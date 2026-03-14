"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TeamCardSix from '@/components/sections/team/TeamCardSix';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Star, Sparkles, Zap, Award, Shield, CheckCircle, Flame, HelpCircle } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="compact"
      sizing="largeSmallSizeMediumTitles"
      background="aurora"
      cardStyle="gradient-bordered"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="The STF Cult"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Programs", id: "programs" },
            { name: "Trainers", id: "trainers" },
            { name: "Membership", id: "membership" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDoubleCarousel
          title="Best Gym in Mohali to Transform Your Fitness"
          description="Professional trainers, modern equipment, and a motivating environment to help you achieve your fitness goals. Join The STF Cult and build strength, discipline, and the best version of yourself."
          background={{ variant: "plain" }}
          tag="⭐ 4.7 Rating from 218 Members"
          tagIcon={Star}
          tagAnimation="slide-up"
          buttons={[
            { text: "Call Now", href: "tel:+916283212020" },
            { text: "Get Free Trial", href: "#contact" },
            { text: "Join Membership", href: "#pricing" }
          ]}
          buttonAnimation="slide-up"
          leftCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/low-angle-female-boxer-jumping-rope_23-2148615061.jpg", imageAlt: "Modern gym interior at The STF Cult" },
            { imageSrc: "http://img.b2bpic.net/free-photo/man-placing-weight-plates-bar_23-2148284927.jpg?_wi=1", imageAlt: "Spacious training floor" }
          ]}
          rightCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-training-outside_23-2149713933.jpg?_wi=1", imageAlt: "Professional fitness training" },
            { imageSrc: "http://img.b2bpic.net/free-photo/woman-takes-dumbbell-from-rack-gym-close-up-her-hand_169016-46934.jpg?_wi=1", imageAlt: "Premium strength training equipment" }
          ]}
          carouselPosition="right"
          ariaLabel="The STF Cult gym hero section"
        />
      </div>

      <div id="why-choose-stf" data-section="why-choose-stf">
        <FeatureCardEight
          title="Why Choose The STF Cult"
          description="Experience a premium fitness environment backed by certified professionals and state-of-the-art facilities designed for your success."
          tag="Premium Fitness Experience"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          features={[
            {
              id: 1,
              title: "Certified Trainers",              description: "Expert guidance from certified strength coaches with years of experience in fitness training and body transformation.",              imageSrc: "http://img.b2bpic.net/free-photo/trainer-helping-beginner-gym_23-2149561878.jpg?_wi=1",              imageAlt: "Certified gym trainer"
            },
            {
              id: 2,
              title: "Modern Equipment",              description: "State-of-the-art gym machines and free weights for effective strength training and bodybuilding workouts.",              imageSrc: "http://img.b2bpic.net/free-photo/woman-exercising-step-machine_23-2147789596.jpg?_wi=1",              imageAlt: "Modern gym equipment"
            },
            {
              id: 3,
              title: "Structured Plans",              description: "Personalized workout programs designed specifically for your fitness goals and current fitness level.",              imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-fitness-gym-workout-routine-checklist_742173-740.jpg",              imageAlt: "Structured workout plans"
            },
            {
              id: 4,
              title: "Beginner Friendly",              description: "Supportive environment perfect for fitness beginners with guidance and encouragement every step of the way.",              imageSrc: "http://img.b2bpic.net/free-photo/woman-listening-music-with-smartphone-after-exercise_1301-7053.jpg?_wi=1",              imageAlt: "Beginner-friendly training"
            },
            {
              id: 5,
              title: "Motivating Environment",              description: "Dynamic and energetic gym atmosphere that keeps you motivated and committed to your fitness journey.",              imageSrc: "http://img.b2bpic.net/free-photo/shaved-head-athletic-male-slim-brunette-female-exercising-with-trx-straps-gym-club_613910-11264.jpg",              imageAlt: "Motivating gym environment"
            },
            {
              id: 6,
              title: "Clean & Safe Space",              description: "Professionally maintained, hygienic training facility with utmost attention to cleanliness and member safety.",              imageSrc: "http://img.b2bpic.net/free-photo/people-social-distancing-work_23-2148961725.jpg",              imageAlt: "Clean gym facility"
            }
          ]}
          buttons={[
            { text: "Start Your Journey", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Why Choose STF Cult features section"
        />
      </div>

      <div id="programs" data-section="programs">
        <ProductCardTwo
          title="Our Gym Programs"
          description="Choose from our comprehensive range of fitness programs tailored to meet your unique goals and fitness level."
          tag="Specialized Training"
          tagIcon={Zap}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            {
              id: "strength",              brand: "STF Cult",              name: "Strength Training",              price: "Custom",              rating: 5,
              reviewCount: "45+",              imageSrc: "http://img.b2bpic.net/free-photo/woman-exercising-step-machine_23-2147789596.jpg?_wi=2",              imageAlt: "Strength training program"
            },
            {
              id: "weightloss",              brand: "STF Cult",              name: "Weight Loss Program",              price: "Custom",              rating: 5,
              reviewCount: "38+",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-female-training-treadmill_23-2148419948.jpg?_wi=1",              imageAlt: "Weight loss training program"
            },
            {
              id: "bodybuilding",              brand: "STF Cult",              name: "Bodybuilding",              price: "Custom",              rating: 5,
              reviewCount: "52+",              imageSrc: "http://img.b2bpic.net/free-photo/woman-takes-dumbbell-from-rack-gym-close-up-her-hand_169016-46934.jpg?_wi=2",              imageAlt: "Bodybuilding program"
            },
            {
              id: "personal",              brand: "STF Cult",              name: "Personal Training",              price: "Custom",              rating: 5,
              reviewCount: "61+",              imageSrc: "http://img.b2bpic.net/free-photo/trainer-helping-beginner-gym_23-2149561878.jpg?_wi=2",              imageAlt: "Personal training sessions"
            },
            {
              id: "beginners",              brand: "STF Cult",              name: "Beginner Fitness",              price: "Custom",              rating: 5,
              reviewCount: "47+",              imageSrc: "http://img.b2bpic.net/free-photo/woman-listening-music-with-smartphone-after-exercise_1301-7053.jpg?_wi=2",              imageAlt: "Beginner fitness program"
            },
            {
              id: "cardio",              brand: "STF Cult",              name: "Cardio & Conditioning",              price: "Custom",              rating: 5,
              reviewCount: "43+",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-female-training-treadmill_23-2148419948.jpg?_wi=2",              imageAlt: "Cardio and conditioning"
            }
          ]}
          buttons={[
            { text: "Explore All Programs", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Gym programs section"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Our Members Say"
          description="Real testimonials from fitness enthusiasts who have transformed their lives at The STF Cult."
          tag="Member Reviews"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          showRating={true}
          animationType="slide-up"
          testimonials={[
            {
              id: "1",              name: "Rajesh Kumar",              handle: "@rajesh_fitness",              testimonial: "The workout atmosphere is very motivating and disciplined. The trainers push you to achieve your best without being overwhelming.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-afro-american-sports-man-with-arms-folded-looking-camera_171337-8263.jpg",              imageAlt: "Rajesh Kumar"
            },
            {
              id: "2",              name: "Priya Sharma",              handle: "@priya_transforms",              testimonial: "The trainers are knowledgeable, supportive and always ready to guide. They made my weight loss journey smooth and achievable.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-athleisure-posing-outdoors_23-2148655856.jpg",              imageAlt: "Priya Sharma"
            },
            {
              id: "3",              name: "Arjun Singh",              handle: "@arjun_bodybuilder",              testimonial: "Warm environment, helpful trainers, and a fitness vibe that keeps you going. The best gym in Mohali without doubt!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/studio-portrait-shirtless-muscular-middle-age-male-holds-dumbbel-isolated-grey-vignette-background_613910-1894.jpg",              imageAlt: "Arjun Singh"
            },
            {
              id: "4",              name: "Neha Patel",              handle: "@neha_fitness",              testimonial: "As a beginner, I was nervous about joining a gym. But the team at STF Cult made me feel welcome and confident from day one.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/group-people-working-out-together-outdoors_23-2149891483.jpg",              imageAlt: "Neha Patel"
            },
            {
              id: "5",              name: "Vikram Sethi",              handle: "@vikram_strong",              testimonial: "Professional training, modern equipment, and affordable pricing. STF Cult offers everything you need for fitness success.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/successful-redhead-man-winning-celebrating-victory-shouting-from-joy-clench-fists-make-fist-pump-gesture-celebrate-triumph-say-yeah-yes-win-prize-standing-white-background_176420-44884.jpg",              imageAlt: "Vikram Sethi"
            },
            {
              id: "6",              name: "Sneha Kapoor",              handle: "@sneha_wellness",              testimonial: "The structured programs and personalized guidance helped me reach my fitness goals faster than I expected. Highly recommended!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-psd/sport-poster-template-with-woman-running_23-2148508855.jpg",              imageAlt: "Sneha Kapoor"
            }
          ]}
          buttons={[
            { text: "Start Your Transformation", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Member testimonials section"
        />
      </div>

      <div id="trainers" data-section="trainers">
        <TeamCardSix
          title="Meet Our Expert Trainers"
          description="Experienced, certified fitness professionals dedicated to helping you achieve your goals."
          tag="Expert Trainers"
          tagIcon={Shield}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          members={[
            {
              id: "1",              name: "Vikram Sharma",              role: "Certified Strength Coach\n5+ Years Experience\nSpecializes in Fat Loss & Strength Training",              imageSrc: "http://img.b2bpic.net/free-photo/woman-helping-man-gym_23-2149627077.jpg",              imageAlt: "Vikram Sharma - Strength Coach"
            },
            {
              id: "2",              name: "Harman Singh",              role: "Advanced Bodybuilding Coach\n7+ Years Experience\nExpert in Muscle Building & Competition Prep",              imageSrc: "http://img.b2bpic.net/free-photo/people-training-together-outdoors_23-2150765118.jpg",              imageAlt: "Harman Singh - Bodybuilding Coach"
            },
            {
              id: "3",              name: "Isha Malhotra",              role: "Certified Fitness Trainer\n4+ Years Experience\nSpecializes in Weight Management & Flexibility",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-boxer-trainer-having-conversation_23-2148426232.jpg",              imageAlt: "Isha Malhotra - Fitness Trainer"
            }
          ]}
          buttons={[
            { text: "Book A Consultation", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Expert trainers section"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardFive
          title="Membership Plans"
          description="Flexible pricing options designed to fit every budget and fitness commitment level."
          tag="Affordable Plans"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          plans={[
            {
              id: "basic",              tag: "Starter",              price: "₹2,999",              period: "per month",              description: "Perfect for fitness beginners and casual gym-goers.",              button: { text: "Start Basic", href: "tel:+916283212020" },
              featuresTitle: "What's Included",              features: [
                "Unlimited gym access",                "Basic workout guidance",                "Access to all equipment",                "Member community",                "Free locker"
              ]
            },
            {
              id: "standard",              tag: "Popular",              tagIcon: Star,
              price: "₹4,999",              period: "per month",              description: "Most popular plan with personal training included.",              button: { text: "Get Standard", href: "tel:+916283212020" },
              featuresTitle: "What's Included",              features: [
                "Unlimited gym access",                "4 personal training sessions",                "Customized workout plan",                "Nutrition guidance",                "Priority support",                "Premium locker"
              ]
            },
            {
              id: "elite",              tag: "Premium",              price: "₹7,999",              period: "per month",              description: "Elite plan with dedicated trainer and advanced programs.",              button: { text: "Join Elite", href: "tel:+916283212020" },
              featuresTitle: "What's Included",              features: [
                "Unlimited gym access",                "2 dedicated trainer per week",                "Advanced training programs",                "Meal planning & nutrition",                "Performance tracking",                "VIP locker & amenities",                "Priority scheduling"
              ]
            }
          ]}
          buttons={[
            { text: "Call for Custom Plans", href: "tel:+916283212020" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Membership pricing plans"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Get answers to common questions about our gym, programs, and membership options."
          tag="Common Questions"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          mediaPosition="right"
          imageSrc="http://img.b2bpic.net/free-photo/man-placing-weight-plates-bar_23-2148284927.jpg?_wi=2"
          imageAlt="STF Cult gym facility"
          faqsAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "Do I need prior gym experience to join?",              content: "No! We welcome beginners with open arms. Our certified trainers will guide you through every step and help you get comfortable with the equipment and exercises."
            },
            {
              id: "2",              title: "Can I get a free trial before committing?",              content: "Absolutely! We offer free trial workout sessions so you can experience our gym, meet the trainers, and see if we're the right fit for your fitness journey."
            },
            {
              id: "3",              title: "What are the gym timings?",              content: "We're open daily from 6:00 AM to 10:00 PM. Our flexible hours accommodate early morning, evening, and late-night workout enthusiasts."
            },
            {
              id: "4",              title: "Do you offer personalized training programs?",              content: "Yes! Our experienced trainers create customized workout programs based on your fitness goals, current fitness level, and health conditions."
            },
            {
              id: "5",              title: "What is your cancellation policy?",              content: "We offer flexible membership terms with minimal cancellation hassles. Contact our team at 062832 12020 for specific details."
            },
            {
              id: "6",              title: "Is parking available at the gym?",              content: "Yes, we have dedicated parking space available for all our members at our facility in Sector 60, Mohali."
            }
          ]}
          buttons={[
            { text: "Book Free Trial", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Frequently asked questions section"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Limited Time Offer"
          title="Start Your Fitness Journey Today"
          description="Join hundreds of members who have transformed their lives at The STF Cult. Get your free trial workout session and meet our expert trainers."
          tagIcon={Flame}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/front-view-smiley-woman-training-outside_23-2149713933.jpg?_wi=2"
          imageAlt="Professional fitness training"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Enter your phone number"
          buttonText="Get Free Trial"
          termsText="By clicking Get Free Trial, you agree to our terms and will be contacted by our team."
          ariaLabel="Contact and free trial section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="The STF Cult"
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Home", href: "#home" },
                { label: "Programs", href: "#programs" },
                { label: "Trainers", href: "#trainers" },
                { label: "Membership", href: "#pricing" }
              ]
            },
            {
              title: "Contact Info",              items: [
                { label: "Phone: 062832 12020", href: "tel:+916283212020" },
                { label: "Email: info@stfcult.com", href: "mailto:info@stfcult.com" },
                { label: "WhatsApp: +91 6283212020", href: "https://wa.me/916283212020" },
                { label: "Get Directions", href: "https://goo.gl/maps/PP79+47" }
              ]
            },
            {
              title: "Location",              items: [
                { label: "SCF 23-24, Phase 3B-1", href: "#" },
                { label: "Sector 60, Mohali", href: "#" },
                { label: "Punjab 160059", href: "#" },
                { label: "Open Daily - Closes 10 PM", href: "#" }
              ]
            },
            {
              title: "Follow Us",              items: [
                { label: "Instagram", href: "#" },
                { label: "Facebook", href: "#" },
                { label: "YouTube", href: "#" },
                { label: "LinkedIn", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2025 The STF Cult. All rights reserved. | Premium Fitness Center in Mohali"
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}