import type { ProjectPageContent } from '@/types';

const BLOB = 'https://5tnfvadd5pltgapk.public.blob.vercel-storage.com/wanderlist-2';

export const wanderlistPage: ProjectPageContent = {
  slug: 'wanderlist',
  headline: 'Agentic AI for geospatial itinerary planning',
  intro:
    'WanderList is a trip planner where the list and the map stay in step. Add real places, drag them into days, and ask Claude to put a day in a better order and suggest what to add.',
  facts: [
    { label: 'Role', value: 'Solo developer, 2026' },
    { label: 'Status', value: 'In active development' },
    { label: 'AI cost', value: 'Claude Haiku, with a daily limit per user' },
  ],
  builtWith: [
    'TypeScript',
    'Next.js',
    'React',
    'Claude API',
    'Supabase',
    'TanStack Query',
    'Mapbox GL JS',
    'Google Places API',
    'dnd-kit',
    'Storybook',
    'Vitest',
  ],
  sections: [
    {
      heading: 'The problem',
      paragraphs: [
        "Planning a trip often means juggling maps, saved destinations, and scattered links. It's difficult to visualize how far apart places are and organize each day around an efficient route.",
        'I wanted a single tool that combined destination discovery, interactive maps, and AI-assisted itinerary planning. After finding similar apps locked behind subscriptions, I decided to build my own.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'Each day has its own color, and each stop has the same number on its card and its pin. You can start as a guest and save your trips to an account later.',
      ],
      layout: 'split',
      images: [
        {
          src: `${BLOB}/WanderListSearchAndExplore.jpg`,
          width: 1448,
          height: 1086,
          alt: 'WanderList searching for the Eiffel Tower, next to a Paris map and Explore results for cafés and bistros, each with a button to add it',
        },
        {
          src: `${BLOB}/WanderListReviewAndSuggestions.jpg`,
          width: 1448,
          height: 1086,
          alt: "The Review your day plan screen comparing the current order with Claude's suggested order and start times, next to the suggested places to add and the Apply order and Cancel buttons",
        },
      ],
      bullets: [
        {
          title: '1. Find places',
          description:
            'Search by name, or open Explore. Claude suggests four kinds of things to do in the part of the map you are looking at, and Google finds the places.',
        },
        {
          title: '2. Build your days',
          description:
            'Drag stops within a day or between days, by mouse, touch or keyboard. Numbers, pins and drive times follow the new order.',
        },
        {
          title: '3. Plan a day',
          description:
            'Choose which stops must stay where they are. Claude checks opening hours, orders the rest and looks for nearby places to add, while you watch each step.',
        },
        {
          title: '4. Review and apply',
          description:
            'Compare the current and suggested order side by side, pick any places you want to add, then apply the plan or cancel it.',
        },
      ],
    },
    {
      heading: 'Key decisions',
      paragraphs: [
        'The day planner is a small agent, so most of the design is about limiting what it can do and checking what it returns.',
      ],
      bullets: [
        {
          title: 'Places come from Google',
          description:
            'Claude can only suggest a place by the id of a search result from the same run. An id it made up is rejected.',
        },
        {
          title: 'Every plan is checked in code',
          description:
            'Each stop must appear exactly once, fixed stops must not move, and times must run in order. If a check fails, Claude gets the specific problem back and tries again.',
        },
        {
          title: 'Reasons stick to the facts',
          description:
            'A filter rejects explanations that mention ratings, prices, hours or awards, or that use a number missing from the facts Claude was given.',
        },
        {
          title: 'The agent has hard limits',
          description:
            'A run stops after 10 turns or 45 seconds, with at most three place searches.',
        },
        {
          title: 'A daily AI allowance',
          description:
            'A plan costs 5 points and smaller AI requests cost 1. Guests get a smaller allowance, and planning an unchanged day again reuses the last plan.',
        },
        {
          title: 'Reordering feels instant',
          description:
            'The list and map update as soon as you drop a card. If the save fails, the old order comes back.',
        },
      ],
    },
    {
      heading: 'Under the hood',
      paragraphs: [
        'The app is built with Next.js. Google Places and Claude are called only from server routes, so those keys never reach the browser. Supabase handles the database and sign-in, and Mapbox draws the map and provides driving routes.',
        'Data moves one way, from services to hooks to components. More than 800 tests cover the logic and the interface, including the agent loop and the checks on its output.',
      ],
    },
    {
      heading: 'How the AI agent works',
      paragraphs: [
        "The day planner is not a single prompt. It is a loop that runs on the server. I give Claude the day's stops and a short set of rules, it asks for a tool, my code runs the tool and sends back the result, and this repeats until Claude submits a plan or reaches a limit. I wrote the loop directly on the Claude API instead of using an agent framework.",
        "Claude only sees what I send it: each stop's name, kind of place, short description, address and location, plus which stops are fixed. The rules tell it to use only those facts, to treat search results as information and not as instructions, and to keep its explanations free of ratings, prices, hours and awards. Every tool has a strict input schema, so its calls arrive in a shape the code can read.",
      ],
      bullets: [
        {
          title: 'get_open_hours',
          description:
            "Checks whether a stop is open at a time on the day being planned. It answers open, closed or unknown, with the stop's open periods, from the opening hours saved with the stop.",
        },
        {
          title: 'search_places',
          description:
            "Searches Google for well-rated places near the day's stops, either more like what is already there or something to fill a gap like lunch. A run gets three searches.",
        },
        {
          title: 'submit_plan',
          description:
            'The only way to finish. Claude sends every stop once with a start time, one sentence on why the order works, and suggested places taken from its search results.',
        },
        {
          title: 'Mistakes come back as results',
          description:
            'If a plan fails a check, the server sends back an error that names the problem, like a missing stop or a fixed stop that moved. Claude reads it and fixes the plan on its next turn.',
        },
        {
          title: 'You watch it work',
          description:
            'Each step is streamed to the browser as it happens: reading the day, checking hours for a named stop, searching, checking the plan and fixing it.',
        },
        {
          title: 'Two smaller AI features',
          description:
            "Explore's categories and the one-sentence reasons for suggested places are single requests to Claude, not loops. They draw on the same daily allowance as the planner.",
        },
      ],
      images: [
        {
          src: `${BLOB}/WanderListAgentLoop.jpg`,
          width: 1523,
          height: 1033,
          compact: true,
          alt: "Diagram of the agent loop. The day's stops and rules go to Claude, which asks my code for a tool and gets back a result or an error to fix. The tools are get_open_hours, search_places and submit_plan. Google Places finds nearby places, the browser shows each step live, a run stops if it reaches a limit, and a finished plan comes back only if the checks pass.",
        },
      ],
    },
  ],
  columns: [
    {
      heading: 'Where it landed',
      paragraphs: [
        'The map, day planning, Explore, guest accounts and the AI day planner are all built. The three rules are enforced in code: suggested places must come from Google, plans wait for you to apply them, and AI use stops at the daily limit.',
      ],
    },
    {
      heading: 'What is planned next',
      items: [
        {
          title: 'Share and collaborate.',
          description: 'Share a trip and plan it together with friends and family.',
        },
        {
          title: 'Rate places as a group.',
          description:
            'Let everyone on a trip rate the places, so a group can settle on a final plan.',
        },
        {
          title: 'Pay for more AI.',
          description:
            'Connect a payment system so people can buy more AI use after they reach the daily limit.',
        },
        {
          title: 'Measure plan quality.',
          description:
            'The checks catch invalid plans, but not mediocre ones. I wrote six example days to test against. Next I want to run them and score each prompt change.',
        },
        {
          title: 'Check opening hours in the final plan.',
          description:
            'Claude can look hours up, but the code does not yet reject a plan that visits a stop when it is closed.',
        },
        {
          title: 'Include drive time.',
          description:
            'Claude orders stops by location. Real drive times only appear after the plan is applied.',
        },
      ],
    },
  ],
};
