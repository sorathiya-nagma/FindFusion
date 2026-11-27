from django.shortcuts import render, redirect
from django.contrib import messages
from django.http import JsonResponse
from django.core.files.base import ContentFile
from django.core.files.storage import default_storage
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from .models import LostItem, FoundItem
from .matching import calculate_match_score

from .forms import LostItemForm, FoundItemForm
from .models import LostItem, FoundItem, Notification
from .ai_generator import generate_item_image
from django.contrib.auth.decorators import login_required 

@login_required
def report_lost(request):

    if request.method == "POST":

        form = LostItemForm(
            request.POST,
            request.FILES
        )

        if form.is_valid():

            lost_item = form.save(commit=False)
            lost_item.user = request.user
            lost_item.save()

            # Check whether an AI image was generated
            ai_image_path = request.session.get(
                "ai_generated_image"
            )

            ai_prompt = request.session.get(
                "ai_generation_prompt"
            )

            # Use AI image only if no real image was uploaded
            if not request.FILES.get("image") and ai_image_path:

                with default_storage.open(
                    ai_image_path,
                    "rb"
                ) as image_file:

                    image_data = image_file.read()

                lost_item.image.save(
                    ai_image_path.split("/")[-1],
                    ContentFile(image_data),
                    save=False
                )

                lost_item.image_type = "ai_generated"

                lost_item.generation_prompt = (
                    ai_prompt or ""
                )

                lost_item.save()

                # Clear AI image from session
                request.session.pop(
                    "ai_generated_image",
                    None
                )

                request.session.pop(
                    "ai_generation_prompt",
                    None
                )

            messages.success(
                request,
                "Your lost item report has been submitted successfully."
            )

            return redirect("report_lost")

    else:

        form = LostItemForm()

    return render(
        request,
        "report-lost.html",
        {
            "form": form
        }
    )

def generate_ai_image(request):

    if request.method != "POST":

        return JsonResponse(
            {
                "success": False,
                "error": "Only POST requests are allowed."
            },
            status=405
        )


    description = request.POST.get(
        "description",
        ""
    ).strip()


    category = request.POST.get(
        "category",
        ""
    ).strip()


    color = request.POST.get(
        "color",
        ""
    ).strip()


    if not description:

        return JsonResponse(
            {
                "success": False,
                "error": "Please enter an item description."
            },
            status=400
        )


    try:

        print("Starting FindFusion AI generation...")


        # Generate image using local AI model
        image = generate_item_image(
            description=description,
            category=category,
            color=color
        )


        # Create unique filename
        import uuid

        filename = (
            f"ai_generated/"
            f"{uuid.uuid4().hex}.png"
        )


        # Convert image to bytes
        image_bytes = _image_to_bytes(image)


        # Save image inside MEDIA_ROOT
        image_path = default_storage.save(
            filename,
            ContentFile(image_bytes)
        )


        # Create image URL
        image_url = default_storage.url(
            image_path
        )


        # Save information in session
        request.session["ai_generated_image"] = image_path

        request.session["ai_generation_prompt"] = description


        print(
            "AI image saved:",
            image_path
        )


        return JsonResponse(
            {
                "success": True,
                "image": image_url
            }
        )


    except Exception as e:

        print(
            "AI generation error:",
            str(e)
        )


        return JsonResponse(
            {
                "success": False,
                "error": str(e)
            },
            status=500
        )


def _image_to_bytes(image):

    from io import BytesIO

    buffer = BytesIO()


    image.save(
        buffer,
        format="PNG"
    )


    return buffer.getvalue()

@login_required
def report_found(request):

    if request.method == "POST":

        form = FoundItemForm(
            request.POST,
            request.FILES
        )

        if form.is_valid():

            # Save the found item
            found_item = form.save()

            # Check this found item against all lost items
            lost_items = LostItem.objects.filter(
                user__isnull=False
            )

            for lost_item in lost_items:

                match_score = calculate_match_score(
                    {
                        "category": lost_item.category,
                        "location": lost_item.location,
                        "description": lost_item.description,
                        "date": lost_item.date,
                    },
                    found_item
                )

                # Create notification if match is 50% or higher
                if match_score >= 50:

                    Notification.objects.create(
                        user=lost_item.user,
                        lost_item=lost_item,
                        found_item=found_item,
                        match_score=match_score,
                        message=(
                            f"Possible match found for your lost item "
                            f"'{lost_item.item_name}' "
                            f"({match_score}% match)."
                        )
                    )

            messages.success(
                request,
                "Your found item report has been submitted successfully."
            )

            return redirect("report_found")

    else:

        form = FoundItemForm()

    return render(
        request,
        "report-found.html",
        {
            "form": form
        }
    )

def find_items(request):
    from datetime import datetime
    from .models import FoundItem
    from .matching import calculate_match_score

    item_name = request.GET.get("item_name", "").strip()
    category = request.GET.get("category", "").strip()
    location = request.GET.get("location", "").strip()
    description = request.GET.get("description", "").strip()
    date_text = request.GET.get("date", "").strip()

    lost_date = None

    if date_text:
        try:
            lost_date = datetime.strptime(
                date_text,
                "%Y-%m-%d"
            ).date()
        except ValueError:
            lost_date = None

    lost_item = {
        "item_name": item_name,
        "category": category,
        "location": location,
        "description": description,
        "date": lost_date,
    }

    matching_items = []

    found_items = FoundItem.objects.all()

    for item in found_items:

        match_score = calculate_match_score(
            lost_item,
            item
        )

        if match_score >= 50:
            item.match_score = match_score
            matching_items.append(item)

    matching_items.sort(
        key=lambda item: item.match_score,
        reverse=True
    )

    return render(
        request,
        "find-item.html",
        {
            "found_items": matching_items,
            "total_items": len(matching_items),
            "search_data": {
                "item_name": item_name,
                "category": category,
                "location": location,
                "description": description,
                "date": date_text,
            },
        }
    )
#def find_items(request):

    from datetime import datetime

    # --------------------------------
    # Get lost-item information
    # --------------------------------

    category = request.GET.get(
        "category",
        ""
    ).strip()

    location = request.GET.get(
        "location",
        ""
    ).strip()

    description = request.GET.get(
        "description",
        ""
    ).strip()

    date_text = request.GET.get(
        "date",
        ""
    ).strip()


    # --------------------------------
    # Convert date
    # --------------------------------

    lost_date = None

    if date_text:

        try:

            lost_date = datetime.strptime(
                date_text,
                "%Y-%m-%d"
            ).date()

        except ValueError:

            lost_date = None


    # --------------------------------
    # User's lost item
    # --------------------------------

    lost_item = {
        "category": category,
        "location": location,
        "description": description,
        "date": lost_date,
    }


    # --------------------------------
    # Find matching FoundItems
    # --------------------------------

    matching_items = []

    found_items = FoundItem.objects.all()


    for item in found_items:

        match_score = calculate_match_score(
            lost_item,
            item
        )


        # Only show matching results
        if match_score >= 50:

            item.match_score = match_score

            matching_items.append(item)


    # --------------------------------
    # Highest match first
    # --------------------------------

    matching_items.sort(
        key=lambda item: item.match_score,
        reverse=True
    )


    # --------------------------------
    # Send results to template
    # --------------------------------

    return render(
        request,
        "find-item.html",
        {
            "found_items": matching_items,
            "total_items": len(matching_items),

            "search_data": {
                "category": category,
                "location": location,
                "description": description,
                "date": date_text,
            },
        }
    )
def contact_finder(request, item_id):

    finder = FoundItem.objects.get(id=item_id)

    return render(
        request,
        "contact-finder.html",
        {
            "finder": finder
        }
    )
def home(request):

    return render(
        request,
        "home.html"
    )
def how_it_works(request):

    return render(
        request,
        "how-it-works.html"
    )
def about(request):

    return render(
        request,
        "about.html"
    )
def login_view(request):

    if request.user.is_authenticated:
        return redirect("login")

    if request.method == "POST":

        username = request.POST.get("username", "").strip()
        password = request.POST.get("password", "")

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:

            login(request, user)

            return redirect("home")

        else:

            messages.error(
                request,
                "Invalid username or password."
            )

    return render(
        request,
        "login.html"
    )
def logout_view(request):

    logout(request)

    return redirect("login")

 
from django.contrib.auth.models import User
from django.contrib import messages


from django.contrib.auth.models import User
from django.contrib import messages
from django.shortcuts import render, redirect


def register(request):

    if request.method == "POST":

        name = request.POST.get("name", "").strip()
        email = request.POST.get("email", "").strip()
        password = request.POST.get("password", "")
        confirm_password = request.POST.get("confirm_password", "")

        # Required fields
        if not name or not email or not password or not confirm_password:
            messages.error(
                request,
                "Please fill in all fields."
            )
            return redirect("register")

        # Password confirmation
        if password != confirm_password:
            messages.error(
                request,
                "Passwords do not match."
            )
            return redirect("register")

        # Check existing email
        if User.objects.filter(username=email).exists():
            messages.error(
                request,
                "An account with this email already exists."
            )
            return redirect("register")

        # Create user
        User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=name
        )

        messages.success(
            request,
            "Registration successful. Please login."
        )

        # Redirect to login page
        return redirect("login")

    return render(
        request,
        "register.html"
    )


def forget_password(request):

    return render(
        request,
        "forget-password.html"
    )


def terms_conditions(request):
    return render(request, "terms.html")


def privacy_policy(request):
    return render(request, "privacy-policy.html")

@login_required
def notifications(request):

    user_notifications = Notification.objects.filter(
        user=request.user
    ).order_by("-created_at")

    unread_count = user_notifications.filter(
        is_read=False
    ).count()

    return render(
        request,
        "notification.html",
        {
            "notifications": user_notifications,
            "unread_count": unread_count,
        }
    )
