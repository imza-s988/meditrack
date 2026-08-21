# Part 11 — Reflection

## 1. Your site has an XSS bug. What can an attacker do, and not do, when the token is in an HttpOnly cookie?

XSS allows an attacker to run harmful JavaScript on a website. If the token is stored in an HttpOnly cookie, the attacker cannot directly read or steal the token using JavaScript. However, the attacker may still be able to perform some actions on the website. HttpOnly mainly protects the token from being accessed by JavaScript.

## 2. Why is 404 better than 403 when patient A asks for patient B's appointment?

A 404 means that the requested appointment was not found. It does not tell Patient A whether Patient B's appointment actually exists. A 403 can tell the user that the appointment exists but they are not allowed to see it. Therefore, 404 can give better privacy to patients.

## 3. Why does `/me` exist when the browser already has a valid cookie?

The cookie tells the server that the user is logged in. The `/me` endpoint is used to get information about the currently logged-in user. For example, it can return the user's name, email, and role. This helps the frontend know which user is currently logged in.

## 4. Your staff panel hides the Confirm button from patients. Why is that not security?

Hiding the Confirm button only hides it from the patient's screen. A patient can still try to send the request directly to the server. The server must check whether the user is a staff member before allowing the appointment to be confirmed. Therefore, security checks should be done on the backend.

## 5. A patient wants to be signed out of every device now. Why is that hard with a JWT?

A JWT normally stays valid until it expires. If a patient is logged in on several devices, each device may have a valid token. Logging out from one device does not automatically make the other tokens invalid. Extra methods are needed to log the user out from every device.

## 6. You set expiresIn to seven days. Argue for shorter and for longer. Which would you pick for a clinic?

A shorter token time is safer because a stolen token will stop working sooner. A longer token time is easier for the user because they do not need to log in again often. For a clinic, I would choose a shorter time because patient information is private and sensitive. Security is more important than keeping the user logged in for a long time.