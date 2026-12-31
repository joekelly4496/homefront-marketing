import Link from "next/link";
import { PostScreen } from "@/components/site/PostScreen";
import { screens } from "@/components/site/Screens";
import { earningsExample, paidJob } from "@/lib/content";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function SomebodyElsesTruck() {
  const ex = earningsExample;
  return (
    <>
      <p>
        You’re driving past a house you finished two years ago, and there’s a
        contractor’s truck in the driveway. You don’t know the name on it.
        There’s lumber on the lawn. They’re getting a deck.
      </p>
      <p>
        You built that house. You know where every pipe is, and you know what’s
        behind the siding where that ledger board is going. They were happy
        with you, too. They sent you a photo at Christmas.
      </p>
      <p>So why didn’t they call?</p>

      <h2>They weren’t unhappy with you</h2>
      <p>
        It’s usually simpler than that. They think of you as the person who
        builds houses. When they wanted a deck, it didn’t cross their mind that
        you’d want the job. Or they figured you were busy. Or they had your
        number in an old phone, and the neighbor had a guy.
      </p>
      <p>
        And it often doesn’t start with the deck. It starts with something
        small. An outlet on the patio, maybe, or the gutters. They
        didn’t want to bother you about gutters, so they found somebody else.
        He did a decent job, he was nice about it, and he left a magnet on the
        fridge. A year later, he’s who they called.
      </p>

      <h2>What it’s worth</h2>
      <p>
        Every house you’ve finished is still paying somebody. The furnace gets
        serviced, a faucet goes, they want a light over the kitchen table. Your
        electrician, your plumber and your HVAC guy could do all of it. They
        already know the house.
      </p>
      <p>
        Here’s an example, with round numbers you can swap for your own. Say
        you have {ex.homes} finished homes, and each one hires somebody for{" "}
        {ex.jobsPerHome === 2 ? "two" : ex.jobsPerHome} small jobs a year. If
        your markup on a job is {usd(ex.markup)}, that’s {usd(ex.yearly)} a
        year, before what the software costs you. Your subs do the work and get
        paid their price for it.
      </p>
      <p>
        That isn’t going to change your life. The deck might. So might the
        basement, or the addition three years from now. The small jobs are how
        you’re still the person they call when it’s a big one.
      </p>

      <h2>Why “call me if you need anything” doesn’t work</h2>
      <p>
        You said it at closing and you meant it. But they don’t know what
        counts as anything, and they’re not going to call a builder about a
        dimmer switch.
      </p>
      <p>
        It’s hard on your end, too. Say they do call. You have to find a sub,
        get a price from him, add something for yourself without it getting
        awkward, send a bill, and chase the check. For one outlet, it isn’t
        worth it. So you give them your electrician’s number and tell them he’s
        great. Now the next job goes to him, and so does the one after that.
      </p>

      <h2>How do I keep past clients from hiring somebody else?</h2>
      <p>
        Be the easiest person to ask, for the small things too, and have a way
        to do small jobs that doesn’t eat your day. Afterkey gives you both.
        It’s software for builders and remodelers that turns the subs you
        already use into your own home service business.
      </p>
      <ul>
        <li>
          Each homeowner gets a portal with your name, logo and colors on it.
          They can describe what they need, or pick a service you’ve listed
          with a price.
        </li>
        <li>
          When something is due on the house, they get a reminder. If you’ve
          turned it on, it asks if they want you to take care of it, and they
          can tap “Yes, handle it for me.”
        </li>
        <li>
          The job goes straight to your sub. He gives his price, your markup
          goes on top, and the homeowner approves the total before anybody
          starts.
        </li>
        <li>
          Your sub does the work and sends photos. The homeowner pays after
          it’s done, and the payment splits between the two of you.
        </li>
      </ul>

      <PostScreen
        shot={screens.services}
        caption="What the homeowner sees: services you offer, with your prices. A real screen from the app, using our made-up demo company."
      />

      <h2>The outlet, done your way</h2>
      <p>
        Say they want two outlets on the patio. Your electrician’s price is{" "}
        {usd(paidJob.subPrice)}. Your markup is {usd(paidJob.markup)}. They
        approve {`$${paidJob.bankPrice.toFixed(2)}`}, which is the price for
        paying by bank, with processing included. When it’s done,{" "}
        {usd(paidJob.subPrice)} goes to him and {usd(paidJob.markup)} goes to
        you.
      </p>
      <p>
        You didn’t set up the visit or send the bill. They asked you for
        something small, it got done, and your company’s name was on it from
        start to finish.
      </p>

      <h2>What about the houses you already finished?</h2>
      <p>
        You can add those. Put them in one at a time, or load up to 1,000 from
        a spreadsheet, and nothing goes out to anybody until you say so. When
        you’re ready, the homeowner gets an invitation with your name on it. If
        the house sells, you can set up the new owner, and they start with a
        clean portal and a builder.
      </p>
      <p>
        You won’t get every job. Some people like their own guy. But the next
        time you drive by and there’s a truck in the driveway, there’s a better
        chance it’s your sub’s. If it is, you’ll already know about it.
      </p>
      <p>
        <Link href="/use-cases/home-service-business">
          See how builders make money after closing
        </Link>
        , or{" "}
        <Link href="/how-it-works">
          follow one paid job from start to finish
        </Link>
        .
      </p>
    </>
  );
}
