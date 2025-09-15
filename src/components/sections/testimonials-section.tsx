
"use client";

import React from "react";
import Autoplay from "embla-carousel-autoplay";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    quote: "Rikki is an inspiring leader whose energy and authenticity make a lasting impression. She has a rare ability to bring people together, creating genuine connections while delivering meaningful impact in the work she leads. Her creativity, integrity, and dedication shine through in every project, and she consistently goes above and beyond to make a difference. Anyone who has the privilege of working alongside Rikki quickly sees the passion and purpose she brings to everything she does.",
    name: "Christine Robertson OAM FGLF",
    title: "OAM — Medal of the Order of Australia, FGLF — Fellow of the Governor’s Leadership Foundation",
    avatar: "CR",
  },
  {
    quote: "I’ve known Rikki personally for many years and have always admired her passion and integrity. Beyond being a supportive and genuine friend, she has achieved incredible success as the Founder and CEO of Treasure Boxes, building it into one of South Australia’s largest children’s charities. Her ability to turn vision into reality, while staying grounded and compassionate, is truly inspiring. Rikki is someone who makes a real difference in the lives of others, and I feel fortunate to know her.",
    name: "Richard Bartlett",
    title: "Personal Contact",
    avatar: "RB",
  },
  {
    quote: "Navigating the complexities of starting a not-for-profit and what's needed were simplified by Rikki's wisdom and experience. She welcomed questions, feedback and saw me through the stages to make it happen. Thank you Rikki.",
    name: "Jonathan Hart",
    title: "Founder of GLASS EMPTY",
    avatar: "JH",
  },
  {
    quote: "Rikki has a deep knowledge on leadership, strategy and operations. She is passionate about supporting communities, her teams and driving the company into the next stage. I have enjoyed working with her. She is a great asset to any team and organisation.",
    name: "Hannah Taylor-Civitarese",
    title: "Personal Contact",
    avatar: "HT",
  },
];


export function TestimonialsSection() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <section className="bg-secondary/30 py-16 pt-8 sm:py-24 sm:pt-12">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <h2 className="font-headline text-4xl font-bold text-primary">References</h2>
        
        <Carousel
          plugins={[plugin.current]}
          className="mx-auto mt-12 w-full max-w-2xl"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          opts={{
            loop: true,
            align: "start",
          }}
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="flex flex-col">
                <div className="p-1 h-full flex flex-col">
                  <Card className="text-left h-full flex flex-col">
                    <CardContent className="flex flex-col flex-grow items-center justify-center p-8 text-center">
                      <blockquote className="mb-6 flex-grow text-lg italic text-foreground">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="flex flex-col items-center">
                        <Avatar className="mb-2">
                          <AvatarImage src={`https://placehold.co/40x40.png?text=${testimonial.avatar}`} />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <p className="font-bold">{testimonial.name}</p>
                        {testimonial.title && <p className="text-sm text-muted-foreground">{testimonial.title}</p>}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
