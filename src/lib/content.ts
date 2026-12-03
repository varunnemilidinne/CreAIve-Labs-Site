// Site content for /services and /case-studies. Every statement matches the product as it works today
// (the same approved facts the website assistant uses). Update this file when the product changes.

export type Service = {
  slug: string
  title: string
  tagline: string
  summary: string
  does: string[]
  never: string[]
  worksWith: string[]          // other service slugs
}

export const servicesData: Service[] = [
  {
    slug: "ai-front-desk",
    title: "AI Phone Agent",
    tagline: "Every call answered, day and night.",
    summary: "Your AI receptionist picks up when you can't, books the job or takes the order, and writes down who called and what they wanted. You see every call as a summary in your dashboard.",
    does: ["Answers calls 24/7 in your business's name", "Books appointments and takes orders", "Logs and summarizes every call", "Builds a profile of each caller from calls and visits"],
    never: ["Quote prices you have not set", "Spend money or text your customers without your approval"],
    worksWith: ["ai-operations", "ai-follow-up", "business-brain"],
  },
  {
    slug: "ai-operations",
    title: "Operations",
    tagline: "The day-to-day work, in one place.",
    summary: "Bookings and jobs, orders, expenses and your team live in the same system as your calls, so nothing is copied between tools.",
    does: ["Bookings and jobs for your trade", "Orders, with table QR ordering for restaurants", "Expenses with receipt scanning", "Staff time cards and a crew portal for the field"],
    never: ["Change your prices or settings on its own", "Share your records with another business"],
    worksWith: ["ai-front-desk", "business-brain", "ai-follow-up"],
  },
  {
    slug: "ai-advertising",
    title: "Advertising",
    tagline: "Ads written, launched and tracked for you.",
    summary: "An AI ad studio writes your ads, and campaigns run on your own Google and Meta accounts. Your ad spend goes straight to the ad platform; CreAIve Labs takes no cut.",
    does: ["AI ad studio for ad copy and creative", "Google Ads and Meta Ads on your own accounts", "Ad spend tracking", "Google Business profile kept current"],
    never: ["Change a budget or commit spend without your approval", "Take a cut of your ad spend"],
    worksWith: ["social-scheduling", "ai-follow-up", "business-brain"],
  },
  {
    slug: "social-scheduling",
    title: "Post Scheduling",
    tagline: "A photo becomes a finished post.",
    summary: "Compose posts for Instagram and Facebook, let AI write the caption, and schedule them for when your customers are online.",
    does: ["Post composer for Instagram and Facebook", "AI-written captions", "Scheduling for the right time", "One calendar of everything going out"],
    never: ["Post anything you have not approved"],
    worksWith: ["ai-advertising", "ai-follow-up"],
  },
  {
    slug: "ai-follow-up",
    title: "Customers and Follow-Up",
    tagline: "Keep every customer coming back.",
    summary: "Review requests, text campaigns, loyalty and win-back work from the customer profiles your calls and visits build automatically.",
    does: ["Review requests with AI reply drafts", "Text campaigns to your customer list", "Loyalty for repeat customers", "Win-back of customers who go quiet"],
    never: ["Send a text campaign you have not approved"],
    worksWith: ["ai-front-desk", "ai-advertising", "business-brain"],
  },
  {
    slug: "business-brain",
    title: "Business Brain",
    tagline: "It predicts, guides and reports, so you don't have to.",
    summary: "Business Brain watches the whole business, predicts what is coming from your own records, seasonal patterns and the weather, tells you what to do next, and writes your reports for you. By the end of the day the report is already on your phone.",
    does: ["Predicts demand from your records, seasonal patterns for your trade and the local weather forecast", "Predicts when each customer is due back and lines up the outreach for your approval",
      "Monitors the day and flags what needs attention", "Sends a daily briefing and a monthly report to your phone", "Answers questions from your own records"],
    never: ["Answer from another business's data", "Act on money or customer messages without your approval"],
    worksWith: ["ai-front-desk", "ai-operations", "ai-follow-up"],
  },
]

export type Example = {
  slug: string
  title: string
  trade: string
  problem: string              // where the business's loop breaks
  built: string                // what CreAIve Labs built for it
  how: string[]                // the loop, step by step, as the product runs it
  builtWith: string[]          // AI agents, computer vision, rules and math, ...
  uses: string[]               // service slugs
}

// Each business has a loop. These are the places it breaks and what was built for each; they describe how the
// product works, not a named customer's results.
export const caseStudiesData: Example[] = [
  {
    slug: "marketing",
    title: "Marketing, run the way ad agencies run it",
    trade: "Every business",
    problem: "Agencies and the Google and Meta ad teams plan campaigns, write the ads, pick the audience, schedule posts and watch every dollar. A local owner has none of that time, so ads get boosted at random, posts go out when there is a spare minute, and nobody knows what the money brought back.",
    built: "The same agency loop inside the business's own system: an AI ad studio, campaigns on the owner's own Google and Meta accounts, a post scheduler and spend tracking, with the owner approving every dollar.",
    how: [
      "The AI ad studio writes the ad and the creative from the business's own name, trade and services",
      "Meta campaigns target a radius around the business; Google and Meta's delivery algorithms then show the ad to the people nearby most likely to act, inside Facebook, Instagram and Google",
      "Posts are written with AI captions and scheduled for when customers are online",
      "The Google Business profile is kept current so local searches find the right hours and photos",
      "Ad spend is tracked against the budget; every budget change waits for the owner's approval, and the spend goes straight to the platform with no cut",
    ],
    builtWith: ["AI agents for ad copy and captions", "Google Ads and Meta Ads on the owner's accounts", "Rules for budgets and approvals"],
    uses: ["ai-advertising", "social-scheduling", "ai-follow-up"],
  },
  {
    slug: "business-brain",
    title: "The business runs itself, and reports to you",
    trade: "Every business",
    problem: "An owner spends the day inside the work and the evening doing the paperwork: guessing how busy tomorrow will be, remembering who is due back, and piecing together what happened. Nobody predicts the slow week or the rainy Saturday until it arrives.",
    built: "An operating system where the AI watches the whole business the way a good manager would. It predicts from the business's own history, seasonal patterns for the trade and the weather, guides the owner through what to do next, and writes the reports itself.",
    how: [
      "Every call, booking, order, job and expense is recorded as it happens, with nobody typing it in",
      "Business Brain predicts what is coming: busy and slow days, seasonal swings for the trade and, for restaurants, how much to prep from the weather forecast, bookings and past sales",
      "It predicts when each customer is due back and lines up the reminder for the owner to approve",
      "During the day it monitors the business and flags what needs attention",
      "At the end of the day nobody writes a report: the daily briefing and the monthly report arrive on the owner's phone",
    ],
    builtWith: ["Forecasts from the business's own records, trade seasonality and weather data", "AI agents that explain and guide", "Rules for what needs the owner's approval"],
    uses: ["business-brain", "ai-operations", "ai-follow-up"],
  },
  {
    slug: "landscaping",
    title: "Quotes without driving out",
    trade: "Landscaping and lawn care",
    problem: "Every quote meant driving to the address, walking the property and measuring the lawn by hand. Hours of unpaid driving before a single dollar of work, and slow quotes lose jobs to whoever answers first.",
    built: "A computer vision model that measures the lawn from satellite imagery. It reads the property at the address, separates the lawn from the house, driveway and trees, and turns the measured area into an estimate.",
    how: [
      "A homeowner calls or asks for a quote; the AI phone agent takes the address",
      "The satellite image of the property is pulled and the lawn is measured with OpenCV, filtering out roofs, pavement and trees",
      "The measured square footage and the owner's own rates produce an estimate ready to send",
      "Every measured property is saved to keep improving the model",
      "Crews clock in and out from the crew portal when the job is booked",
    ],
    builtWith: ["Computer vision (OpenCV) on satellite images", "Math from the owner's rates", "AI phone agent"],
    uses: ["ai-operations", "ai-front-desk"],
  },
  {
    slug: "restaurant",
    title: "No missed orders at peak hour",
    trade: "Restaurants and cafes",
    problem: "At peak hours the phone rings while the line is full. Calls go unanswered, orders are rushed and written down wrong, and extra food ends up in the trash. We have watched restaurants lose one or two orders on an ordinary day this way.",
    built: "One loop from the front desk to the kitchen: the AI answers every call and takes the order, orders flow straight to the orders list and the point of sale, and the kitchen side plans prep and tracks waste.",
    how: [
      "The AI phone agent answers every call at peak and takes the order, so no call goes to voicemail",
      "The order lands in the orders list and can go straight to a Clover point of sale",
      "Guests at a table order by scanning a QR code",
      "Prep sheets and a waste log show what to prepare and what is being thrown out",
      "The customer gets a text when the order is ready; a waitlist call goes out when a table opens",
    ],
    builtWith: ["AI phone agent", "Order and point-of-sale integration", "Prep and waste tracking"],
    uses: ["ai-front-desk", "ai-operations", "business-brain"],
  },
  {
    slug: "pet-grooming",
    title: "The front desk and the back room, connected",
    trade: "Grooming and pet care",
    problem: "Groomers have their hands on a dog, not the phone. Calls get missed at the front, and when a groom finishes in the back someone has to stop and call the owner to come pick up.",
    built: "The front desk and the grooming room share one system: the AI books the appointment, and when the groom is marked done, the system calls the owner automatically.",
    how: [
      "A client calls, even after hours; the AI books the bath and trim",
      "A deposit link can go out by text to hold the slot",
      "The groomer marks the dog done in the back; the system calls the owner and texts that the pet is ready for pickup",
      "After the visit a review request goes out, with an AI-drafted reply ready",
      "Clients who have not booked in a while show up on the win-back list",
    ],
    builtWith: ["AI phone agent", "Automatic calls and texts on status changes", "Rules for follow-up"],
    uses: ["ai-front-desk", "ai-follow-up"],
  },
  {
    slug: "your-business",
    title: "Your business, built around how you work",
    trade: "Every other trade",
    problem: "Every business has its own loop: how a customer reaches you, what your front desk does, what your team does next, how you deliver the service. Generic software makes you work its way.",
    built: "You describe your business, your front desk, your employees and how you serve your customers. CreAIve builds an operating system that does that work the way you do it, with AI agents where judgment is needed and plain math and rules where it is not.",
    how: [
      "You describe your business in plain words: what you sell, who calls, what happens next",
      "Specialist AI agents design your records, screens and automations for your trade",
      "Calculations, schedules and checks run as code, so numbers are exact",
      "The system is checked automatically, every page and form opened, before you see it",
      "For example, a pool service got pools, visits, water readings and routes, and a reading outside the safe range is flagged on the visit",
    ],
    builtWith: ["AI agents for design and judgment", "Code for math, schedules and checks", "Automatic testing before you see it"],
    uses: ["ai-operations", "ai-front-desk", "business-brain"],
  },
]

export const serviceBySlug = (slug: string) => servicesData.find((s) => s.slug === slug)
