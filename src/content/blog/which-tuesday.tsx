import Link from "next/link";
import { PostScreen } from "@/components/site/PostScreen";
import { screens } from "@/components/site/Screens";

export default function WhichTuesday() {
  return (
    <>
      <p>
        The bathroom door has rubbed since the house settled. It’s twenty
        minutes of work. You called your trim guy three weeks ago and he said
        he’d swing by Tuesday.
      </p>
      <p>
        Tuesday went by. You texted him and he sent back a thumbs up. The next
        Tuesday went by too. Now the homeowner has emailed you a list, and the
        door is at the top of it, in bold.
      </p>
      <p>
        He isn’t a bad sub. He hung every door in that house and did it right.
        He’s on somebody else’s job now, the one he’s getting paid for this
        week, and your door is the thing he’ll get to.
      </p>

      <h2>Why a good sub stops coming back</h2>
      <p>
        While the house was going up, he had reasons to answer you. There was a
        draw coming, and there was a next phase he wanted to be on. Now he’s
        been paid. A callback is a free trip across town in the middle of a
        paying day, so it slides.
      </p>
      <p>
        It’s also easy to let it slide, because nothing really happened when he
        did. He told you Tuesday on the phone. Nobody wrote it down, and the
        homeowner never heard it from him. The only person who knows he missed
        it is you, and you’re busy too.
      </p>

      <h2>What the door costs you</h2>
      <p>
        Start with your time. Every week he doesn’t come, you’re making the
        same call to him and the same apology to her. Three weeks in, you’ve
        spent more time on that door than it would take to fix it. A lot of
        builders end up throwing a plane in the truck and doing it themselves
        on a Saturday.
      </p>
      <p>
        Or you pay someone else to do it. Then you’ve paid for that door twice,
        and the second time came out of your pocket.
      </p>
      <p>
        Then there’s her. She doesn’t know your trim guy, and she has no idea
        he’s the holdup. What she knows is that you built the house, she told
        you about the door, and it still rubs. If a neighbor asks how you were
        to work with, she’s going to tell them about the door.
      </p>

      <h2>Why calling him again doesn’t fix it</h2>
      <p>
        You can call more. It works while you’re doing it, and it stops when
        you get busy, because the whole thing runs on you remembering. If you
        have one open item, you’ll remember it. When you’ve got nine, across
        six houses and five subs, one of them is going to get lost, and the
        homeowner will be the one to tell you.
      </p>
      <p>
        A spreadsheet has the same problem. It’ll hold the list for you, but it
        won’t call anybody.
      </p>

      <h2>How do I get a sub to come back and finish?</h2>
      <p>
        Nobody can make him want to. What you can do is give him a deadline he
        can see, put the visit in writing with the homeowner on the other end
        of it, and have something other than you keep after him. That’s how
        Afterkey handles it. It’s software for builders and remodelers, and it
        starts when you hand over the keys. Here’s the same door.
      </p>
      <ul>
        <li>
          The homeowner sends the request through a portal with your company’s
          name on it, with a photo of where the door rubs.
        </li>
        <li>
          It goes to your trim guy with a deadline on it. You set how long he
          gets to answer and how long he gets to pick a day.
        </li>
        <li>
          If he lets the deadline go by, he gets reminded, and he keeps getting
          reminded until he does something about it. You get told once, so you
          can step in if you want to.
        </li>
        <li>
          When he picks a day, it’s a date and a window, and she sees it too.
          Now he’s told the person who’s going to be home waiting for him.
        </li>
        <li>
          If the window passes and he hasn’t finished the job, you get an alert
          about it, and so does he. You find out that day, before the angry
          email.
        </li>
        <li>
          He can’t mark it done without photos of the finished work.
        </li>
      </ul>

      <PostScreen
        shot={screens.attention}
        caption="What you see: only the jobs where a sub has gone past his deadline. A real screen from the app, using our made-up demo company."
      />

      <h2>What changes for him</h2>
      <p>
        He doesn’t have to download anything or remember a password. The job
        comes to him as a link, by email, or by text with the texting add-on.
        He taps it and gets the address, what’s wrong, the photo, and how to
        get into the house. He can do the door on the way home from another
        job without calling you first.
      </p>
      <p>
        He’s also not hearing it from you anymore. You can keep the phone for
        talking to him about the next house.
      </p>

      <h2>What changes for you</h2>
      <p>
        You stop being the reminder. Each morning at 7 you get one email with
        what’s open, what moved, and what needs you. If the door is moving, you
        don’t have to think about it.
      </p>
      <p>
        You also end up with a record. When a request came in, when he
        answered, when he said he’d be there and when he finished are all on
        that house. The next time you’re choosing between two trim guys, you
        won’t be going on memory.
      </p>
      <p>
        And the homeowner who used to chase you for a door has a portal with
        your name on it, one that works. She’ll use it again when she wants
        shelves built in the office, and that one’s a paid job.
      </p>
      <p>
        See <Link href="/how-it-works">how Afterkey works</Link>, or read{" "}
        <Link href="/blog/middleman-between-homeowners-and-subs">
          why you’re the one apologizing for your sub
        </Link>
        .
      </p>
    </>
  );
}
