import { Nav }        from "@/components/Nav"
import { Hero }       from "@/components/sections/Hero"
import { Mission }    from "@/components/sections/Mission"
import { Progress }   from "@/components/sections/Progress"
import { Timeline }   from "@/components/sections/Timeline"
import { PullQuote }  from "@/components/sections/PullQuote"
import { Pillars }    from "@/components/sections/Pillars"
import { Strategies } from "@/components/sections/Strategies"
import { Numbers }    from "@/components/sections/Numbers"
import { Sectors }    from "@/components/sections/Sectors"
import { Closing }    from "@/components/sections/Closing"
import { Footer }     from "@/components/sections/Footer"
import { Marquee }    from "@/components/ui/Marquee"

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Mission />
        <Progress />
        <Marquee />
        <Timeline />
        <PullQuote />
        <Pillars />
        <Strategies />
        <Numbers />
        <Sectors />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
