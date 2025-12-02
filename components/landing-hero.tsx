"use client";

import TypewriterComponent from "typewriter-effect";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const LandingHero = () => {
    const { isSignedIn } = useAuth();

    return(

        <div className="relative w-full min-h-screen flex items-center justify-center">
            <video
                autoPlay
                loop
                muted
                className="absolute inset-0 w-full h-full object-cover z-0"
            >
                <source src="/video/video.mp4" type="video/mp4" />
            </video>
            <div className="text-white font-bold py-36 text-center space-y-5 z-10 relative">
                <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl space-y-5 font-extrabold">
                    <h1>
                        The Best AI-Powered App for
                    </h1>
                    <div className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                        <TypewriterComponent
                           options={{
                                strings:[
                                    "Chatbot.",
                                    "Photo Generation.",
                                    "Music Generation.",
                                    "Code Generation.",
                                    "Video Generation.",                                
                                ],
                                autoStart: true,
                                loop: true,
                           }}
                         />
                    </div>
                </div>  
                <div className="text-sm md:text-xl font-light text-white" >
                       Create content like never before with our AI-powered app.
                 </div>  
                 <div>
                    <Link href={isSignedIn ? "/dashboard" : "/sign-up"}>
                        <Button variant="premium" className="md:text-lg p-4 md:p-6 rounded-full font-semibold cursor-pointer ">
                               Start Generating For Free
                        </Button>
                    </Link>
                 </div>
                  <div className="text-white text-xs md:text-sm font-normal">
                      No credit card required.
                  </div>
            </div>
        </div>
    )
}