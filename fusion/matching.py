 

from difflib import SequenceMatcher


def text_similarity(text1, text2):

    text1 = (text1 or "").lower().strip()
    text2 = (text2 or "").lower().strip()

    if not text1 or not text2:
        return 0.0

    if text1 == text2:
        return 1.0

    return SequenceMatcher(
        None,
        text1,
        text2
    ).ratio()


def calculate_match_score(lost_item, found_item):

    # =========================
    # ITEM NAME = 35%
    # =========================

    name_score = text_similarity(
        lost_item.get("item_name"),
        found_item.item_name
    )

    name_points = name_score * 35


    # =========================
    # CATEGORY = 20%
    # =========================

    category_score = text_similarity(
        lost_item.get("category"),
        found_item.category
    )

    category_points = category_score * 20


    # =========================
    # LOCATION = 20%
    # =========================

    location_score = text_similarity(
        lost_item.get("location"),
        found_item.location
    )

    location_points = location_score * 20


    # =========================
    # DESCRIPTION = 15%
    # =========================

    description_score = text_similarity(
        lost_item.get("description"),
        found_item.description
    )

    description_points = description_score * 15


    # =========================
    # DATE = 10%
    # =========================

    date_points = 0

    lost_date = lost_item.get("date")

    if lost_date and found_item.date:

        difference = abs(
            (lost_date - found_item.date).days
        )

        if difference == 0:
            date_points = 10

        elif difference == 1:
            date_points = 8

        elif difference <= 3:
            date_points = 6

        elif difference <= 7:
            date_points = 3

        else:
            date_points = 0


    # =========================
    # TOTAL SCORE
    # =========================

    total_score = (
        name_points
        + category_points
        + location_points
        + description_points
        + date_points
    )

    return round(total_score)