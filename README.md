# DKP Arena

DKP Arena is a front-end esports platform prototype that combines tournament registration, live streaming, subscription tiers, wallet perks, practice rewards, and player profile tracking into one connected demo experience.

The project is built as a static web app using HTML, CSS, and JavaScript. It stores demo data in the browser with `localStorage`, so it can be opened and tested without a backend server.

## Features

- User login and signup prototype
- Protected dashboard flow using browser storage
- Esports command center dashboard
- Tournament registration using virtual perks
- Live stream prototype with viewer count and stream controls
- Live chat with subscription-based user tags
- Subscription plans: Free, Prime, and Elite
- Wallet system for adding and spending perks
- Practice arena for earning reward perks
- Player profile with stats, team, region, wallet, and activity
- Recent activity feed shared across pages
- Responsive desktop and mobile navigation

## Subscription Model

The prototype includes three membership tiers:

| Plan | Cost | Benefits |
| --- | ---: | --- |
| Free | 0 perks | Public live streams, standard tournament queue, basic profile stats |
| Prime | 400 perks | Priority registration, subscriber drops, Prime chat tag |
| Elite | 900 perks | Prime benefits, boosted rewards, Elite badge/profile/chat status |

Subscriptions are saved locally and reflected across the dashboard, profile, subscription page, and live chat.

## Wallet and Perks

DKP Arena uses a virtual currency called `perks`.

Users can:

- Add perk bundles to their wallet
- Spend perks on tournament registration
- Spend perks on subscription upgrades
- Earn perks from practice activities
- Track all changes in the activity feed

## Streaming Prototype

The live page demonstrates the structure of an esports broadcast experience.

It includes:

- Live tournament stream layout
- Viewer count display
- Pause and resume stream control
- Match spotlight card
- Subscriber drop messaging
- Interactive chat box

This is a visual and interactive prototype. It does not connect to a real video streaming service yet.

## Project Structure

```text
.
├── index.html             # Main dashboard / command center
├── login.html             # Login page
├── signup.html            # Signup page
├── tournaments.html       # Tournament registration page
├── live.html              # Live stream and chat page
├── subscriptions.html     # Membership plans and perk bundles
├── wallet.html            # Wallet and transaction page
├── practice.html          # Practice reward page
├── profile.html           # Player profile page
├── hello.html             # Alternative landing/demo layout
├── style.css              # Main styling
└── script.js              # App logic and localStorage state
```

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Browser `localStorage`
- Google Fonts

## How to Run

1. Clone the repository.

```bash
git clone https://github.com/your-username/your-repo-name.git
```

2. Open the project folder.

```bash
cd your-repo-name
```

3. Open `login.html` in your browser.

No installation or backend setup is required.

## Demo Flow

1. Open `login.html` or `signup.html`.
2. Log in or create a prototype account.
3. Visit the dashboard.
4. Add perks from the wallet or subscription page.
5. Register for tournaments.
6. Upgrade to Prime or Elite.
7. Open the live page and post a chat message.
8. Visit the profile page to see updated account details and activity.

## Current Limitations

This project is a front-end prototype. It currently does not include:

- Real backend authentication
- Real database
- Real payment gateway
- Real video streaming
- Real tournament bracket engine
- Admin dashboard
- Secure server-side validation

## Future Improvements

Planned or possible improvements include:

- Backend integration with Node.js, Firebase, PHP, Django, or another server framework
- Real user accounts and database storage
- Payment gateway integration
- Real-time chat using WebSockets
- Live video streaming using HLS, WebRTC, Twitch, or YouTube embeds
- Tournament bracket generation
- Leaderboards and ranking system
- Team creation and management
- Admin panel for managing users, matches, and events
- Notifications for registrations, matches, and rewards

## Purpose

DKP Arena was created as a presentation-ready prototype to demonstrate how an esports platform can connect competition, streaming, monetization, rewards, and player identity in one user experience.
