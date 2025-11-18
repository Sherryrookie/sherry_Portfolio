import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import App_Feature from '../../images/portfolio/psyche/App_Feature.png';
import Fin_Plan from '../../images/portfolio/psyche/Fin_Plan.png';
import Marketing_Strategy from '../../images/portfolio/psyche/Marketing_Strategy.jpg';
import Product_Pricing from '../../images/portfolio/psyche/Product_Pricing.png';
import Technical_Concept from '../../images/portfolio/psyche/Technical_Concept.png';
import Technical_Concept_2 from '../../images/portfolio/psyche/Technical_Concept_2.png';
import Section from '../Layout/Section';

const PsycheProject: FC = memo(() => {
  return (
    <Section className="bg-neutral-900 text-white" sectionId={SectionId.None}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="py-12 sm:py-16 lg:py-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            AI Chatbot: Psyche
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8 text-center max-w-2xl mx-auto">
            A grief-support AI application that uses personalized dialogue and voice reproduction to accompany
            bereaved users, helping them process emotions through safe, private conversations.
          </p>
        </div>

        {/* Project Motivation + App Feature */}
        <div className="space-y-12 sm:space-y-16">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Project Motivation & App Features
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  During the pandemic, millions of people around the world experienced bereavement at the same time.
                  Prolonged grief has been formally recognized as a mental health condition, yet{" "}
                  <span className="text-purple-400 font-semibold">professional counseling is expensive</span> and
                  limited by time and place. Friends and relatives cannot accompany users 24/7, and people may hide
                  their emotions due to self-esteem or privacy concerns.
                </p>
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  <span className="text-purple-400 font-semibold">Psyche</span> aims to provide an always-available
                  companion by combining voice technology, conversation databases, and machine learning, so users can
                  keep talking with a familiar voice whenever they need support.
                </p>
                <ul className="space-y-2 text-sm sm:text-base md:text-lg text-gray-300">
                  <li>
                    <span className="text-purple-400 font-semibold">Diary:</span> A safe space to say everything you
                    want, record your thoughts, and comfort your mind.
                  </li>
                  <li>
                    <span className="text-purple-400 font-semibold">Memory Box:</span> Store precious photos, videos,
                    and memories of family and friends so they can be revisited together with the AI companion.
                  </li>
                  <li>
                    <span className="text-purple-400 font-semibold">Personal Account & Settings:</span> Each user has a
                    private account and customizable settings to protect emotional and data privacy.
                  </li>
                </ul>

                {/* App UI flow image */}
                <div className="mt-6 w-full">
                  <Image
                    alt="Psyche app main flows: entering the app, main menu, click to speak, personal account, and settings."
                    className="rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300 w-full h-auto"
                    src={App_Feature}
                    width={1200}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Know-why: Application Operation + Sound Reproduction */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Technical Know-why
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  Psyche combines a <span className="text-purple-400 font-semibold">conversation model</span> and a{" "}
                  <span className="text-purple-400 font-semibold">sound model</span> to generate responses that feel
                  emotionally supportive and sound like a familiar person.
                </p>
                <ul className="space-y-2 text-sm sm:text-base md:text-lg text-gray-300">
                  <li>
                    <span className="text-purple-400 font-semibold">Conversation Model Training:</span> Dialogue data
                    from surveys and online sources are stored in a conversation database. Personal conversation
                    records are then used to fine-tune a model that reflects each user&apos;s desired style and tone.
                  </li>
                  <li>
                    <span className="text-purple-400 font-semibold">Application Operation:</span> The user&apos;s voice
                    is recognized and converted to text, processed by the conversation model, and then transformed into
                    a reply that is converted back into speech.
                  </li>
                  <li>
                    <span className="text-purple-400 font-semibold">Sound Model Training:</span> Voice samples are used
                    to train a sound model that reproduces or approximates the target speaker&apos;s vocal
                    characteristics.
                  </li>
                </ul>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="aspect-video">
                    <Image
                      alt="Psyche technical diagram showing conversation model training, sound model training, and application operation."
                      className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 w-full h-full object-cover"
                      height={450}
                      src={Technical_Concept}
                      width={800}
                    />
                  </div>
                  <div className="aspect-video">
                    <Image
                      alt="Psyche sound reproduction diagram comparing two speakers in the frequency domain using Mel spectrograms."
                      className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 w-full h-full object-cover"
                      height={450}
                      src={Technical_Concept_2}
                      width={800}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product & Pricing */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Product Pricing
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  Psyche offers tiered packages so users and families can choose the level of customization they need.
                </p>
                <ul className="space-y-2 text-sm sm:text-base md:text-lg text-gray-300">
                  <li>
                    <span className="text-purple-400 font-semibold">Customized Package – $1,399 per person</span>{" "}
                    (or <span className="text-purple-400 font-semibold">$1,799</span> without any existing voice
                    materials): includes a customized dialogue model, customized vocals, and full access to the
                    <span className="text-purple-400 font-semibold"> Diary</span> and{" "}
                    <span className="text-purple-400 font-semibold">Memory Box</span> features in Psyche.
                  </li>
                  <li>
                    <span className="text-purple-400 font-semibold">Family Package – $600 per person:</span> gives
                    family members access to the same customized voice and conversation model, with their own private
                    accounts.
                  </li>
                </ul>

                <div className="mt-6 w-full">
                  <Image
                    alt="Psyche product categories and price table showing customized and family packages."
                    className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 w-full h-auto"
                    src={Product_Pricing}
                    width={1200}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marketing Strategy */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Marketing Strategy
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  The marketing plan combines product design, social media, and professional partnerships to reach
                  users who need long-term emotional support.
                </p>
                <ul className="space-y-2 text-sm sm:text-base md:text-lg text-gray-300">
                  <li>
                    <span className="text-purple-400 font-semibold">Product Marketing:</span> Monthly updates to the
                    question list to keep conversations fresh, fully customizable accounts to protect privacy, and
                    added features like Diary and Memory Box to deepen engagement.
                  </li>
                  <li>
                    <span className="text-purple-400 font-semibold">Social Media Marketing:</span> Official Facebook,
                    Instagram, and Line@ accounts plus targeted ads to reach potential users online.
                  </li>
                  <li>
                    <span className="text-purple-400 font-semibold">Cooperation Partners:</span> funeral service
                    providers (as channel partners), psychotherapists (to refine customized replies), and influencers /
                    KOLs who can share Psyche&apos;s story.
                  </li>
                </ul>

                <div className="mt-6 w-full">
                  <Image
                    alt="Psyche marketing strategy slide showing branding and tagline 'Let Psyche take you to the impossible.'"
                    className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 w-full h-auto"
                    src={Marketing_Strategy}
                    width={1200}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Plan */}
        <div className="space-y-12 sm:space-y-16 mt-12 mb-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Financial Plan
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  The initial funding plan focuses on building a minimum viable product and supporting early promotion.
                  If the team secures venture capital, development can start immediately.
                </p>
                <ul className="space-y-2 text-sm sm:text-base md:text-lg text-gray-300">
                  <li>
                    <span className="text-purple-400 font-semibold">Personnel Costs:</span> The largest portion of the
                    budget is reserved for core team members working on product design, AI models, and engineering.
                  </li>
                  <li>
                    <span className="text-purple-400 font-semibold">Application Development & MVP:</span> Funds are
                    allocated for building the first edition of the app, including backend infrastructure and model
                    deployment.
                  </li>
                  <li>
                    <span className="text-purple-400 font-semibold">Marketing & Advertising:</span> A dedicated share of
                    the budget supports early-stage promotion and user acquisition.
                  </li>
                  <li>
                    <span className="text-purple-400 font-semibold">Others:</span> Remaining costs cover operations and
                    contingencies during the startup phase.
                  </li>
                </ul>

                <div className="mt-6 w-full">
                  <Image
                    alt="Psyche financial plan pie charts showing cost distribution and start-up fund allocation."
                    className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 w-full h-auto"
                    src={Fin_Plan}
                    width={1200}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
});

PsycheProject.displayName = 'PsycheProject';
export default PsycheProject;
