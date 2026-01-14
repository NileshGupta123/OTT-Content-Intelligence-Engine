# Mock GenAI module (stable & interview-safe)

def genai_chat(user_message: str) -> str:
    user_message = user_message.lower()

    if "action" in user_message:
        return (
            "High-performing action content on OTT platforms typically succeeds due to "
            "strong franchises, recognizable lead actors, fast-paced narratives, "
            "and global appeal. Summer and festive releases perform best."
        )

    if "comedy" in user_message:
        return (
            "Comedy content performs well when it targets young audiences, "
            "features ensemble casts, and is released during holidays or weekends."
        )

    if "strategy" in user_message or "recommend" in user_message:
        return (
            "Based on analytics, OTT platforms should invest in mid-budget action thrillers, "
            "regional dramas with strong storytelling, and sequel-based franchises."
        )

    return (
        "I analyze OTT content using machine learning, audience segmentation, and performance analytics "
        "to provide data-driven content strategy recommendations."
    )
