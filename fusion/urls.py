
from django.urls import path

from . import views


urlpatterns = [
    path(
        "",
        views.home,
        name="home"
    ),

    path(
        "find-item/",
        views.find_items,
        name="find_items"
    ),

    path(
        "report-lost/",
        views.report_lost,
        name="report_lost"
    ),

    path(
        "report-found/",
        views.report_found,
        name="report_found"
    ),

    path(
        "generate-ai-image/",
        views.generate_ai_image,
        name="generate_ai_image"
    ),

    path(
        "contact-finder/<int:item_id>/",
        views.contact_finder,
        name="contact_finder"
    ),

    path(
        "how-it-works/",
        views.how_it_works,
        name="how_it_works"
    ),

    path(
        "about/",
        views.about,
        name="about"
    ),

    path(
        "login/",
        views.login_view,
        name="login"
    ),

    path(
        "logout/",
        views.logout_view,
        name="logout"
    ),
    path(
    "forgot-password/",
    views.forget_password,
    name="forgot-password"
    ),
    path(
    "register/",
    views.register,
    name="register"
    ),
    path(
    "login/",
    views.login_view,
    name="login"
    ),

    path(
    "terms/",
    views.terms_conditions,
    name="terms"
    ),

    path(
    "privacy-policy/",
    views.privacy_policy,
    name="privacy-policy"
    ),
    path(
    "notifications/",
    views.notifications,
    name="notifications"
),
]


