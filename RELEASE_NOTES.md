# Release notes

Versions follow the date: **YEAR.MONTH.RELEASE**, with a `-betaN` suffix while in beta.

## 2026.12.8

**Recipes: less to scroll past**
- Tags have moved into **Filter and sort**, so a long list of tags no longer pushes your recipes down the page. A chosen
  tag shows above the list; tap it to remove it.
- The **Tonight** card is now a single slim strip.
- The choices in **Filter and sort** are compact buttons instead of long lists.
- A chosen tag now also narrows Favourites, Recent and your course or category choices.

The phone app gets the same layout in its 2026.12.6 update.

## 2026.12.7

**Phone app: shopping photos and list icons**
- The phone app can now receive each shopping item's photo and barcode, and each list's icon, so the app's Shopping screen
  looks the same as the one here. Nothing changes on this screen. Older versions of the phone app keep working: they leave
  these details alone.

## 2026.12.6

**Choose what AI and voice assistants may see**
- New in Settings (administrators): **AI and voice assistants**.
  - **Names**: first names, initials ("E."), or anonymous ("Child 1", "Adult 1"). With anonymous names the points
    sensors are renamed too (for example `sensor.ksh_family_hub_child_1_s_points`), unless you renamed them yourself.
  - **Pocket money**: on screen only (as before, the AI never sees amounts), the AI can say it, or off.
  - **Calendar**: everything, no notes or places, or busy/free only.
  - **Chore points**: on or off. Off removes the points sensors (the points themselves stay).
  - **Changes by voice**: on or off.
- This covers what the Family Hub gives Home Assistant: its calendars, lists, sensors and its own AI tools. Other tools
  an assistant is given (for example ones that read any Home Assistant file) are not covered.

**Voice can do more**
- The **KSH Family Hub** AI tools are now there whichever parts are switched on, not only with Finance.
- *"What's on tomorrow?"*: events, meals and chores for any day.
- *"I fed the cat"* / *"mark Sam's bins as done"*: ticks off today's chore (or a late one). A child's chore then waits for
  an adult to approve it; voice can never approve.
- *"Add the dentist on Friday at 9:30 for Sam"*: adds a family calendar event.
- *"Put lasagne on Thursday's dinner"*: plans a recipe from the recipe book.

**Recipe timers on your voice satellites** (Home Assistant 2026.12 and later)
- Meals → Timers now shows the timers on your voice satellites (Voice Preview Edition, Kiosk Satellite and other ESPHome
  satellites), including ones you set by voice, with the device's name. Pause, +1 min and cancel work from there.
- New **Start timers on** choice (in Timers and in Meals settings). Pick a satellite and the timers from recipe steps and
  the quick buttons are made on that satellite, so they ring there exactly like a timer set by voice. "This screen" keeps
  the old behaviour. If Home Assistant can't be reached, the timer starts on the screen as before.
- Nothing changes if Home Assistant has no timer lists (older versions, or no satellites). The old
  `sensor.vpe_timer…` template sensors still work if you made them.
- Satellite timers are kept in memory by Home Assistant, so a restart clears them.
- Restart Home Assistant after updating.

## 2026.12.5

**A new look: the Inter typeface**
- The whole hub, including Shopping, Meals, Chores, Calendar, Finance and the kids' screen, now uses **Inter**, a clear sans-serif made for screens.
- The font comes with the integration, so it looks the same on every phone, tablet and computer and works without the internet. Shopping no longer downloads its fonts from Google.
- A font picked in Shopping → Appearance → Font Family still applies to the shopping list.
- Inter is free to use under the SIL Open Font License (`www/fonts/INTER-LICENSE.txt`).

**Fix**
- Finding the screen that heard a pocket money question no longer logs a deprecation warning on Home Assistant 2026.12.
- Restart Home Assistant after updating.

## 2026.12.4

**Pocket money is shown, never told to the AI**
- New AI tools, **KSH Family Hub** (when Finance is on). Tick it under your AI agent's *AI tools*.
- Ask *"how much pocket money does Mia have?"*: the agent replies *"I can't answer that but it is now displaying"*,
  and the cash, bank and total appear on the screen that heard the question (Kiosk Satellite screens), on a screen
  in the same room if a speaker heard it, or as a notification in Home Assistant. The agent is never given the amounts.
- The agent is also told to name people by first name only.
- Restart Home Assistant after updating.

## 2026.12.3

**Ask Assist or your AI agent about the family**
- New entities on the **KSH Family Hub** device: the **family calendar** and the **meal plan** as calendars, **today's
  chores** and each **shared shopping list** as to-do lists, and sensors for **dinner tonight**, **today in the
  calendar**, **chores left today** and each child's **points**.
- Expose them under **Settings → Voice assistants → Expose**, then ask *"what's on this week?"*, *"what chores are left
  today?"*, *"what's for dinner?"* or *"add bread to the groceries list"*.
- People are named by first name only. Nothing about money is put in any entity. Private shopping lists are left out.
- A shopping list can no longer be linked (Shopping settings → Home Assistant sync) to the hub's own to-do list for it.
- Restart Home Assistant after updating.

## 2026.12.2

**Connect the phone and tablet app with a QR code**
- **Settings → Phone and tablet app → Show QR code** (administrators). Scan it from the app's *Home Assistant* screen (needs app version 2026.12.1 or newer). The code works once and for five minutes, then it is useless, so a photo of the screen taken later does nothing.
- The app gets an access token of its own. It appears under your profile → **Security** in Home Assistant with the device's name; delete it there to disconnect that device.
- Restart Home Assistant after updating (this adds a small connection address, `/api/ksh_family_hub/pair`, that works only with a valid code).

**Fix**
- The fourth Chores tab (**Points**) was cut off on narrow phones. With four tabs the ones not in use now show as icons there.

## 2026.12.1

**Seasonal jobs**
- **In season now** on the Chores **Today** screen suggests up to three home and garden jobs for this time of year. Adults see it. **+** adds a one-off chore for the coming weekend; **✕** hides that job until next year.
- **All seasonal jobs** lists all 44 by season. A job added out of season is dated for the first weekend of its next month.
- The months suit New Zealand and the southern hemisphere, and move by six for homes north of the equator.
- Switch the suggestions off in the Chores settings (**Suggest jobs for this time of year**).

**OpenMoji (optional)**
- **Settings → Emoji** lets each device show [OpenMoji](https://openmoji.org) in place of its own emoji, including on the kids screen. The device's emoji stay the default.
- About 1 MB is downloaded from your Home Assistant, only once OpenMoji is chosen.
- OpenMoji is by the OpenMoji project, licensed CC BY-SA 4.0.

Both are in the web hub; the phone app does not show them yet.

Restart Home Assistant after updating.

## 2026.11.6

**Shopping**
- In **list view**, every item has **−** and **+** buttons. Grams and millilitres change by 50. When the next **−** would remove the item, it shows as a bin.

**Weekend jobs**
- A chore can now be **one job across several days**, such as mowing the lawn on Saturday *or* Sunday. It is done once, paid once and only overdue after the last day. Reminders repeat each day until it is done.
- For a chore you already have: open it, choose **Weekly**, tap **Weekend job** and save.
- The weekend chore templates now cover Saturday and Sunday as one job.
- The KSH Family Hub phone app needs version 0.1.0-stage6.3 or later to understand this.

**Easier to get around**
- Tap the **settings gear** again to go back to where you were. While settings are open it is labelled **Settings**.
- **Quick add** is now a lightning bolt.

Restart Home Assistant after updating.

## 2026.11.5

**More room on a phone**
- The list and menu buttons in **Shopping**, and the view, keep-awake and add buttons in **Meals**, now sit on the tab row beside the settings gear, with a line between them. In Meals the tabs you are not on show as icons so everything fits.

**Simpler settings**
- **Shopping:** *Region & Catalog* and *Appearance* are gone from its settings. Colours are in the hub's settings, the region is under **Change Region/Language** in the menu, and tiles per row is in the list's menu. Emojis, recently used, the picture folder and fonts are now under **Pictures & text**. **Custom regions…** is on the Region and language sheet.
- **Meals:** the *Appearance* tab is now **General**, without the language, recipe columns and list/tiles choices.

**New picture folders**
- Pictures now live in `config/www/images/ksh-family-hub/shopping` and `.../recipes` (`/local/images/ksh-family-hub/...`).
- On the first start, pictures from `images/groceries`, `images/shopping_list_manager` and `images/recipe_manager` are **copied** there and the saved links are updated. The old folders are left as they were. The previous data is kept in `.storage/ksh_family_hub.before_picture_move.*`.
- Put new pictures of your own in the new folder: pictures added to an old folder afterwards are not picked up.
- A picture folder you chose yourself is left unchanged.

Restart Home Assistant after updating.

## 2026.11.4

- **Sync for the KSH Family Hub phone app.** A new `ksh_sync` part lets the standalone Android app keep its own copy of the family's people, chores, calendar, finance, shopping lists, recipes and meal plan in step with this Home Assistant, at home, away (Nabu Casa) or over a VPN. It only answers administrators (the data includes people and their PIN hashes), and only changes a part if it is exactly what the app last saw, so a change made here at the same moment is merged, never overwritten. Private shopping lists are never sent. Nothing changes in the web cards.

## 2026.11.3

- **The menu stays at the bottom of the screen on a phone.** In the Home Assistant app the Family Hub page was not always given a height, so the menu ended up after the whole recipe list. The hub now sizes itself to the screen (and again when the phone turns or the keyboard opens).

## 2026.11.2

- The logo is found next to the app's own files instead of at a fixed Home Assistant path, so it also shows when Home Assistant is behind a sub-path proxy, and in the website demo.
- The website (<https://thekiwismarthome.github.io/ksh-family-hub/>) with a live demo and 16 tutorials and how-tos goes live with this release. The demo uses sample people and data only.

## 2026.11.1

The first full release. Everything from the betas below, plus a round of speed work for using the hub away from home and a review of the whole thing.

**Faster away from home**
- Home Assistant now loads a **2 KB loader** on every page instead of the whole app. The app and each part (Shopping, Meals, Chores, Calendar, Finance) are fetched the first time they are used and kept by the browser for good, so a phone on mobile data downloads them once.
- Files are served **pre-compressed**. The Shopping part went from 1.5 MB to 0.6 MB (product pictures as WebP; the barcode scanner, barcode drawing and backup zip load only when used), and Meals from 0.5 MB to 0.4 MB.
- A chore or routine step now shows as done **at once** and is confirmed in the background (it used to wait for the round trip). Each action reloads once, not twice.
- A person's own photo is sent **once** and kept on the device, instead of with every list.
- The calendar asks for events, chores and Home Assistant calendars **at the same moment**, not one after the other.
- The hub no longer redraws for every unrelated Home Assistant change (lights, sensors), which saves battery on a phone and on a bedside screen.
- The logo went from 138 KB to 30 KB.

**Fixes and improvements from the review**
- "Today" is the family's today (Home Assistant's time zone), also when a phone is abroad or set to another zone. Before, a phone in another zone could show tomorrow's chores or call something late too early.
- A problem sending a chore reminder no longer stops pocket money being paid (and the other way round).
- The kids screen, the Calendar and Chores use the same clock, and the kids screen link (`/ksh-family-hub?kids=Mia`) works as a panel route.
- The README, the website with a live demo and the tutorials are new: <https://thekiwismarthome.github.io/ksh-family-hub/>.
- The integration has its own icon in Home Assistant.

Upgrading: restart Home Assistant, then hard-refresh the browser (Ctrl+Shift+R). Dashboards that use `custom:ksh-family-hub-card` or `custom:ksh-family-hub-kids-card` keep working without changes.

## 2026.11.1-beta10

- **A searchable emoji picker everywhere an emoji is chosen** (chores, routine steps, rewards, calendar events, people, what money was spent on). Type a word ("swim", "dentist", "bins", "piano") and it finds the emoji; or browse about 1,800 emojis by group. The few you use most are remembered and shown first, and the usual suggestions are still there. The list comes from the Unicode emoji names and keywords, with extra words added for lessons, sports, appointments and chores (for example *swimming lessons* finds the swimmer).
- **Neutral menu icons.** The icons in the bottom bar, the side rail, the More sheet, the Home page and the menu settings are all one calm neutral colour now. The one you are on (or, in settings, each part that is switched on) takes the theme's colour.
- **Shopping**: the list and recipe titles under the top bar are gone (the top bar already says where you are). Shopping has a tiles / list button next to the three dots, and the View choice is removed from the three-dot menu.

## 2026.11.1-beta9

- **Meals: tiles or list.** A button at the top of Recipes switches between the list and tiles (and Meals settings → Recipe grid → Recipe view); the choice is remembered.
- **Summary cards are back**, in the theme colour: *Left to buy / Estimated* at the top of a shopping list, and *Tonight* (what is planned for dinner, with a Cook or Plan button and how many dinners are planned this week) at the top of Recipes.
- **Shopping**: the list title no longer has a chevron and no longer jumps to Lists (use the Lists tab); the search button is gone (the search bar is always there); the *Estimated total* bar at the bottom is gone (the summary card at the top has it).
- Shopping and Meals now use the theme's colours for their buttons and highlights instead of their own green and orange.
- **Kids screen link**: Chores settings → Kids screen has a *Link* button for each child that copies an address (`/ksh-family-hub?kids=Mia`) opening the screen full size, with no dashboard card needed.
- **Shopping and Meals no longer show their own version numbers.** They are not separate apps any more: the version is under the hub's Settings → About.
- Fixed a second warning in the Home Assistant log: the shopping image folder was set up on Home Assistant's main thread at start-up. It now runs in the background.

## 2026.11.1-beta8

- **Ten colour themes, each with a light and a dark version**, taken from the mobile app palettes on paletadecolores.org: Graphite, Fintech blue and green (the new default), Indigo calendar, Fresh food green, Health and wellness, Delivery orange, Coral dating, Social pink and purple, Roasted café and Lavender meditation. Choose one in Settings → Theme; Dark / Light / Match Home Assistant still decides which version you see. The dark versions use a calm, near-neutral background so the colour stays on the buttons, tabs and highlights. The themes colour every part of the hub, including Shopping and Meals. If you had picked Midnight, Slate, Forest or Dusk before, you get the nearest new theme.
- Chores, Calendar and Finance now take their accent colours from the theme instead of fixed teal, purple and blue.
- Fixed a warning in the Home Assistant log: moving the old Shopping List Manager images at start-up read the disk on Home Assistant's main thread. It now runs in the background.

## 2026.11.1-beta7

- **Preferred name and pictures for people.** Each person can have a preferred name (shown everywhere, never taken from the Home Assistant login) and a picture: an emoji, the Home Assistant picture of their linked login, or a photo of their own (shrunk to a small square on the device). The picture shows in the Chores and Calendar filters, on every chore, on calendar events, in Finance and in the people lists.
- **New logo**: the house with "Family Hub" under it, in the image itself.
- **Chores show who they are for**: the faces of the assigned people (or of who did it) sit at the left of each chore, with their colour as a stripe.
- **Routines are listed per person.** A routine for several children is one card for each child, under their name, each with its own progress and points. An adult can open a child's card and tick steps for them. (Assign a routine to several people as before; only the view changed.)
- **Calendar**: the month and year are shown above the calendar; every day with something on it shows it (event emojis, and the number of chores) on a phone too; chores now show in the month view by default; the **Open chores** button in a chore's popup works.
- **Kids screen** (new card `custom:ksh-family-hub-kids-card`): a big, colourful chores, routines and points screen for one child, made for a bedside display (Kiosk Satellite, Fully Kiosk, a wall tablet). Tick chores, go through a routine one step at a time, see stars, pocket money progress and rewards to ask for. Four looks (galaxy, candy, ocean, jungle). A child with a PIN is asked for it once on a device that is not signed in as them. Copy the card from Chores settings → Kids screen.

## 2026.11.1-beta6

- **People are no longer created from Home Assistant logins.** An adult (or a Home Assistant administrator) adds each person under People & guests, and can link them to a login if they have one (that login is then always them). Logins nobody linked simply pick a person on a shared tablet. A person who has a login can now be removed (the login is not touched), so profiles that the earlier beta created for every login can be cleared out there.

## 0.1.0-beta.5

- **Chores** (new part of the hub, can be switched off like Shopping and Meals):
  - Assign a chore to one person, several, or **Anyone**. Repeat **Daily, Weekly** (pick the days) or **Custom** (every N days, weeks or months).
  - **Children** mark a chore done, **adults** approve it. Points are paid **once**, when it is approved (an adult doing a chore themselves counts straight away). An adult can send a chore back or undo an approved one, which takes the points back.
  - **Routines**: step-by-step morning or evening routines for children, paying into the same points balance when the last step is done.
  - A **reminder at each chore's own due time**: sent to the phones set up for the people it is assigned to, otherwise shown in Home Assistant's notifications. A `ksh_chores_due` event fires too, for automations.
  - A **standard list** of about 30 chores (with emojis) and two standard routines to start from.
  - Points: balances for everyone, a history, and adults can add or take away points.
- **People & guests**: every Home Assistant user gets a profile; adults can add children and guests who have **no Home Assistant login**, give each a role (adult, child, guest), an emoji and an optional PIN, and pick who is using a shared tablet. Guests only see chores assigned to them.
- **Calendar** (new part, own tab, can be switched off): family events for school, sport, appointments, reminders and birthdays.
  - **Month, Week, Day and Agenda** views. In the month view a day card next to the month lists the chores and events of the day you tap; put it on the **right, left, bottom or top** (Calendar settings, per device).
  - Events: type (School, Sport, Appointment, Reminder, Birthday, Family, Other), emoji, who it is for, all day or timed, multi-day trips, **repeats** (daily, weekly on chosen days, monthly, yearly, custom, with an optional end date), location, notes and a **reminder** (at the time, 10/30 minutes, 1 hour or 1 day before) sent like chore reminders. A `ksh_calendar_reminder` event fires too.
  - Shows your **chores** on the days they are due, and any **Home Assistant calendars** you switch on (Google, local, school, holidays...), read only.
  - Quick add has Event, Reminders and Birthdays now. Guests only see events they are on.
- **Chores**: routine **steps have their own days** (pack the school bag on weekdays only, brush teeth every day); chores have a **starting date** and a **Once** option; a chore is **overdue** only after its day has ended or its due time has passed, never before it starts, and an Overdue section shows on Today; Today has an **All / Chores / Routines / Calendar** switch.
- **PIN logins**: a person with a PIN can pick their own name on any device and tick off their own chores and routines. On a shared login the integration now checks the PIN itself (a token is kept on that device); an adult profile needs a PIN there, so a child cannot pick it. Anyone can set or change their own PIN from Chores > Settings; five wrong tries lock it for a minute.
- **Celebrations**: when a child finishes a chore or routine an animation plays (ticker tape, fireworks, balloons or a star shower, or off). Each person picks their own under Chores > Settings > Celebration; adults can pick for anyone. A short one for a chore, a bigger one for a routine or the last chore of the day. Chores ticked in the calendar's Day view celebrate too.
- Calendar: chores can be shown in the Day, Week, Agenda and Month views (per device) and ticked off from the Day view; the faces (picture or emoji, in the person's colour) of who each event or chore is for sit on the left or right of its card (per device); the two month/face settings sit side by side on a wide display.
- Settings: Parts of the hub and Menu order are now one **Menu** list with arrows and switches.
- **Finance** (new part, can be switched off): pocket money. Every child has a **Cash** account and a **Bank** account and sees what they have and what it was spent on. Adults add money, record a purchase (taken from Cash, Bank or some of each, never below zero), move money between Cash and Bank, and can undo an entry. A child only sees their own.
- **Spend your points** (Chores > Points): a list of rewards with a points cost, with 12 standard ones to start from (screen time, choose dinner, ice cream, sleepover...). A child asks, an adult says yes and the points are spent once; an adult spends straight away.
- **Pocket money rules** (Chores > Points), per child: how many points to earn each week or month, how much it pays, and whether it goes into Cash or Bank. When the week or month ends it is paid into their Finance account automatically, once. It starts with the next full week or month; chores and routines count, bonuses do not.
- The empty **Routines** menu entry is gone (routines live in Chores). **Finances** is back as the new Finance part.
- Chores settings: the duplicate "Who is using this device" block is gone; tap your name at the top to switch.
- **Menu order and access**: each login can move the menu entries into the order it wants (Settings > Menu order); administrators can hide entries from individual people (Settings > Who can see what). Hiding only tidies the menu, it is not a lock. The Finances entry is gone.
- Menu: People & guests; Quick add > Chores opens the add-a-chore list.
- Pop-ups close by swiping them down.
- Tablet: the logo sits top left with the menu below it; the household name has no label; the logo is a little bigger.
- The Settings tab on Shopping, Meals and Chores is now an icon, always at the right of the tab row.

## 0.1.0-beta.4

- **New top bar** on every page: KSH logo, then the household name on Home (the page name everywhere else).
  The logo is no longer in the menu list.
- **Households** (backend `ksh_family_hub/households/*`): the first is created from your Home Assistant name and is open
  to everyone with a login. Create more from the menu, then invite people (anyone with a Home Assistant login and a Person).
- **Menu (top right):** household switcher, Invite member, Settings, Change Region/Language.
- **Quick add** (+ left of the menu): Shopping List (adds to the active list) and Recipes (opens a new recipe).
  Reminders, Chores and Birthdays are listed and marked Soon.
- **Themes:** Settings > Theme: Midnight, Slate, Forest, Dusk (dark and light).
- The Shopping and Meals Settings sub-tabs are back; the gear moved into the menu as global Settings.

## 0.1.0-beta.3

- **KSH logo** at the top left: top of the icon rail on tablets, top left of the new top bar on phones. Tap it for Home.
- **Settings gear on every page** (top right). Shopping/Cards and Meals open their own settings; Home and the
  other pages open the hub settings. The separate Settings sub-tabs in Shopping and Meals are gone.
- The Home Assistant menu button moved into the top bar.
- The card is now cached under the new version number, so updating no longer needs a cache clear.

## 0.1.0-beta.2

- **Fixed: existing Recipe Manager / Shopping List Manager data was not imported.** Home Assistant lists `.storage`
  once at startup and treats files copied in later as missing, so the hub started empty. The import now writes
  through Home Assistant's storage API. It runs once per part (on the first start of this version) and replaces
  the empty data the previous beta created. Originals are never touched.
- **Cards** (loyalty cards) is now its own menu entry instead of a tab inside Shopping.
- Removed the padlock badges.
- Hub settings → Parts of the hub now lists every menu entry with a switch. Flip as many as you like: the page
  stays open and changes apply in the background. Shopping and Meals still load/unload their part of the
  integration; the other entries only show or hide their menu item.
- About shows how many files were imported from each old integration.


## 0.1.0-beta.1

First combined beta of Recipe Manager and Shopping List Manager.

- One integration (`ksh_family_hub`) and one card (`ksh-family-hub-card`, also a sidebar panel).
- Phone bottom bar + *More* sheet, tablet icon rail.
- Recipes and Shopping can each be switched off.
- Existing Recipe Manager / Shopping List Manager data is copied in on first start (originals untouched).
- Placeholder entries for the sections still to come.
