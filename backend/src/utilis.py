import re

import smtplib
from email.message import EmailMessage
import os
from dotenv import load_dotenv

load_dotenv()

def send_support_email(feedback_type: str, priority: str, subject: str, description: str, user_email: str, to_email: str):
    EMAIL_ADDRESS = "support@endspace.com.au"
    EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")

    # Format the body
    body = f"""
    Issue Type: {feedback_type}
    Priority: {priority}
    Subject: {subject}
    Description: {description}
    User Email: {user_email}
    """

    # Create email
    msg = EmailMessage()
    msg['Subject'] = f"[Feedback] {subject}"
    msg['From'] = EMAIL_ADDRESS
    msg['To'] = to_email
    msg.set_content(body)

    # Send email
    with smtplib.SMTP("smtp.gmail.com", 587) as smtp:
        smtp.starttls()
        smtp.login(EMAIL_ADDRESS, EMAIL_PASSWORD)
        smtp.send_message(msg)


def send_invite_email(to_email: str, name: str, invited_by: str, role: str, department: str):
    EMAIL_ADDRESS = "support@endspace.com.au"
    EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")

    subject = "You're invited to join Endspace"
    body = f"""
    Hi {name},

    You have been invited to join Endspace as a {role} in the {department} department.

    Invited by: {invited_by}
    Please visit the following link to access your account:
    http://54.211.156.88/

    Best regards,  
    Endspace Team
    """

    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = EMAIL_ADDRESS
    msg["To"] = to_email
    msg.set_content(body)

    with smtplib.SMTP("smtp.gmail.com", 587) as smtp:
        smtp.starttls()
        smtp.login(EMAIL_ADDRESS, EMAIL_PASSWORD)
        smtp.send_message(msg)

def normalize_response(answer: str):
    formatted_answer = re.sub(r'\n\s*\n', '\n', answer).strip()

    return formatted_answer