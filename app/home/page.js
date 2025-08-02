import Hero from "@/components/Hero/Hero";
import Image from "next/image";
import PostsPageContainer from "./posts/page";
import MaterialPrices from "./MaterialPrices";
import SubscriptionPlans from "./SubscriptionPlans";

export default function Home() {
    return (
        <div className="flex flex-col justify-between items-center">
            <Hero />
            {/* <Image
                src="/hero.png"
                alt="Hero Image"
                width={800}
                height={600}
                className=""
                priority
            /> */}

            <MaterialPrices/>
            <div>
                <PostsPageContainer/>
            </div>
            <SubscriptionPlans/>
        </div>
    );
}
