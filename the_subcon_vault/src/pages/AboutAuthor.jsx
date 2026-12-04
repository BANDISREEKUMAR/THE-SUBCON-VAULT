import authorImg from "../assets/logos/author.png";
import productionHouseImg from "../assets/logos/production-house.png";

export default function AboutAuthor() {
  return (
    <div className="min-h-screen w-full bg-black text-white">
      {/* ===================== SECTION 1: AUTHOR INFO ===================== */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 md:p-12 bg-gradient-to-br from-gray-900 via-purple-900 to-black">
        <h2 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-6 text-center">
          About the Mind Behind the Stories
        </h2>

        <div className="w-32 h-1 bg-gradient-to-r from-yellow-500 via-yellow-300 to-yellow-500 mb-6"></div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          {/* Author Image with Hover Glow */}
          <img
            src={authorImg}
            alt="Author"
            className="
              w-48 h-48 md:w-72 md:h-72 object-cover rounded-full shadow-lg
              transition-all duration-300
              hover:shadow-[0_0_25px_rgba(234,179,8,0.7)]
              hover:scale-105
            "
          />

          {/* Author Info */}
          <p className="text-gray-300 leading-relaxed text-sm md:text-base max-w-xl">
            I am{" "}
            <span className="text-yellow-400 font-semibold">
              Sreekumar Bandi
            </span>
            , a
            <span className="text-yellow-400 font-semibold">
              {" "}
              B.Tech graduate
            </span>{" "}
            and storyteller who began writing in my twenties. My debut book,
            <span className="text-yellow-400 font-semibold">
              {" "}
              Over Confidence of an Overthinker
            </span>
            , explores the silent struggles of overthinking and self-awareness.
            I continued with
            <span className="text-yellow-400 font-semibold">
              {" "}
              MSN Part 1: The Echoes Within
            </span>{" "}
            and
            <span className="text-yellow-400 font-semibold"> Prelived - A Journey Between Dream and Reality</span>
            , narratives rooted in psychological depth and societal reflection.
            Through psychological and self-help themes, I aim to encourage
            <span className="text-yellow-400 font-semibold">
              {" "}
              mental resilience
            </span>{" "}
            and personal growth. Every project is driven by a passion for
            storytelling that educates and inspires.
          </p>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-yellow-500 via-yellow-300 to-yellow-500"></div>

      {/* ===================== SECTION 2: PRODUCTION HOUSE ===================== */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 md:p-12 bg-gradient-to-br from-gray-800 via-blue-900 to-black">
        <h2 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-6 text-center">
          About the Producers Behind the Vault
        </h2>

        <div className="w-32 h-1 bg-gradient-to-r from-yellow-500 via-yellow-300 to-yellow-500 mb-6"></div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          {/* Production House Image with Hover Glow */}
          <img
            src={productionHouseImg}
            alt="Production House"
            className="
        w-48 h-48 md:w-72 md:h-72 object-cover rounded-2xl shadow-lg
        transition-all duration-300
        hover:shadow-[0_0_25px_rgba(234,179,8,0.7)]
        hover:scale-105
      "
          />

          {/* Production House Info (SEO Friendly & Highlighted) */}
          <p className="text-gray-300 leading-relaxed text-sm md:text-base max-w-xl">
            <span className="text-yellow-400 font-semibold">
              The DareHack Productions
            </span>{" "}
            is a creative production unit focused on
            <span className="text-yellow-400 font-semibold">
              {" "}
              psychological and societal narratives
            </span>{" "}
            that explore human emotions and real-life experiences. Managed by{" "}
            <span className="text-yellow-400 font-semibold">
              Sreekumar Bandi
            </span>
            , the banner has already launched
            <span className="text-yellow-400 font-semibold"> three books</span>,
            with additional projects in development. The vision extends beyond
            books — creating
            <span className="text-yellow-400 font-semibold">
              {" "}
              short films and movie scripts
            </span>{" "}
            that bring impactful stories to life across multiple mediums.
            DareHack Productions aims to be a platform where ideas transform
            into narratives that
            <span className="text-yellow-400 font-semibold">
              {" "}
              inspire, challenge perspectives, and resonate with audiences
            </span>{" "}
            through meaningful storytelling.
          </p>
        </div>
      </section>
    </div>
  );
}
