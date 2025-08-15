import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { GoArrowLeft } from "react-icons/go";
import { useNavigate } from "react-router";
import { Typewriter } from "react-simple-typewriter";

const GardenDesign = () => {
   useEffect(() => {
      AOS.init({
        duration: 2900,
        once: true,
      });
    }, []);
  const navigate = useNavigate();
  return (
    <div className="w-7/12 mx-auto">
      <div>
        <h2 className="text-2xl md:text-4xl lg:text-6xl my-4 md:my-7 lg:my-14 text-green-900">
          <Typewriter
            cursor
            cursorBlinking
            delaySpeed={2000}
            deleteSpeed={40}
            loop={0}
            typeSpeed={90}
            words={[
              "Hello Beginner's",
              "A beginner’s guide to designing a garden",
              "Gardening Community",
              "Community",
            ]}
          />
        </h2>
        <img data-aos="fade-right" src="https://i.postimg.cc/q7Q8PV9Z/CW0C97.webp" alt="" />
        <p className="my-3 text-gray-500">
          The thing that has shocked me most about owning my own home, is how
          much I have begun to love gardening. Designing a garden has been fun.
          Let me tell you, I was not remotely interested in gardening growing up
          (despite my mum being a keen gardener) and in our first flat, I became
          utterly disheartened when my first attempt at gardening failed. I
          tried to grow a pot of lavender on our rather chilly, north-facing,
          almost sunless balcony: it died.
        </p>
        <p className="text-gray-500 pb-4">
          I have learned a lot in my four years in this house: I have devoured
          gardening books and spent an inordinate amount of time on the RHS
          website. I have a subscription to Gardeners’ World magazine and am on
          the waiting list for an allotment. Although I am not a professional
          gardener by any stretch of the imagination, as an amateur gardener, I
          have a lot to share. So here is my beginner’s guide to designing a
          garden.
        </p>
      </div>

      <div>
        <img data-aos="fade-left" src="https://i.postimg.cc/ZRtxPxzJ/1433x956.jpg" alt="" />
        <h3 className="text-3xl text-green-900 py-7">
          Learn about your garden space
        </h3>
        <p className="text-gray-500">
          I am not a patient person and so I sympathise if this is not what you
          want to hear, but taking it slow is my best advice. You need to learn
          about your garden before making any design decisions. By doing this,
          you will get better results overall and need to make fewer changes
          later on.
        </p>
        <p className="py-3 text-gray-500">
          I hope this guide will be compatible with big and small gardens, as
          even a space a few metres squared will have little pockets of sun and
          shade. My experience is based on my own garden, which is an L-shape
          and about 6m x 16m (at the longest point) and I will refer to it a
          lot.
        </p>
      </div>

      <div>
        <h3 className="text-2xl text-green-900">
          Designing a garden – the basics
        </h3>
        <img data-aos="fade-right"
          className="my-6 w-full"
          src="https://i.postimg.cc/qvBVsJbg/image-2.webp"
          alt=""
        />
        <p className="text-center text-gray-500">
          I love sketching out my ideas to help me plan the garden.
        </p>
      </div>

      <div>
        <h3 className="text-[20px] md:text-2xl text-green-900">Start with a sketch</h3>
        <p className="text-gray-500">
          Get a notebook, and roughly sketch out the main sections of the
          garden. Note down anything that can’t be changed, such as a patio or
          large tree, because these will need to be taken into account in your
          design. This is my sketch:
        </p>
        <img data-aos="fade-left"
          className=" w-full object-cover my-3"
          src="https://i.postimg.cc/05MKdxMk/imagee.webp"
          alt=""
        />
        <p className="text-center text-gray-500">
          This basic sketch sets out the areas of the garden that are fixed. It
          doesn’t need to be fancy or to-scale. It is just a way to get your
          ideas on paper.
        </p>
      </div>

      <div>
        <h3 className="text-2xl text-green-900 py-3">Work out the aspect</h3>
        <p className="text-gray-500">
          Which way does your garden face? The easiest way to work this out is
          with a smartphone. Download a compass app. Stand at the bottom of your
          garden, facing the garden, and open your app; it will tell you which
          way your garden faces. Mine faces north east. Do the same in front of
          your fences. Once you know what way your fences face, deciphering
          plant labels will be easier. They often have guidance on planting
          locations, such as ‘position against a south facing wall’. Remember to
          stand in front of the fence, facing away from it, to work out its
          aspect. Note the way the fences face on your sketch.
        </p>
        <p className="py-3 text-gray-500">
          As a general rule, north-facing gardens get the least amount of sun,
          followed by east-facing, then west-facing and finally south-facing
          gardens spend most of the day in full sun. North and east-facing
          gardens are generally cooler than south and west-facing gardens. The
          size of the garden will affect the rule – a larger garden will always
          receive some sun no matter what aspect it is.
        </p>
        <h3 className="text-2xl text-green-900">Track the sun</h3>
        <p className="py-3 text-gray-500">
          Once you know the aspect of the garden, you should observe the
          movement of the sun during the course of day. My bottom patio is sunny
          in the morning, but never warm. The sun then travels across the
          garden, with the top end being sunny most of the day. The corners get
          really hot. The whole garden is in shade by about 5pm. Knowing which
          parts of the garden are mostly in sun or shade helps you choose
          plants. Plant labels often say ‘full sun’ or ‘part shade’ for example.
        </p>
        <img data-aos="fade-right"
          className="w-full lg:h-[600px] object-cover my-4"
          src="https://i.postimg.cc/pLN7CD20/my-2013-vegetable-garden-layout-drawing.jpg"
          alt=""
        />
        <p className="text-center text-gray-500">
          Setting out roughly which areas are in sun and shade for most of the
          day will help you design your garden.
        </p>
      </div>

      <div>
        <h3 className="text-2xl text-green-900 py-3">
          Is it windy or sheltered?
        </h3>
        <p className="pb-3 text-gray-500">
          Keep a note of how windy the garden is. Urban gardens like mine tend
          to be more sheltered, as there are houses all around. If you live on
          top of a hill or by the coast, it’s likely to be windier. You may have
          areas within the garden that are more or less exposed than others and
          even an otherwise sheltered garden may have a small wind tunnel.
        </p>
        <p className="text-gray-500">
          Whether the garden is sheltered or exposed will affect what grows well
          and may impact on where you decide to place certain items of
          furniture.
        </p>
        <h3 className="text-2xl text-green-900 py-3">Zoning the Garden</h3>
        <p className="text-gray-500">
          Now you have a rough idea of the sun movement microclimates in your
          garden, consider what you want from the garden.
        </p>
        <h3 className="text-2xl text-green-900 py-3">
          Designing a garden – what to include
        </h3>
        <p className="text-gray-500">
          How you use your garden is personal to you. You may really want to
          grow lots of plants and have wide borders. Or you may want a huge
          entertaining space with a fully-fledged outdoor kitchen. Get ideas
          from Pinterest and gardening shows such as Love Your Garden or Your
          Garden Made Perfect.
        </p>
        <p className="py-3 text-gray-500">
          In your notebook, make a list of what you would most like to include
          in your garden. Some ideas might be:
        </p>
       <div className="text-gray-500">
         <li>Vegetable garden</li>
        <li>Family dining table</li>
        <li>Kids play area</li>
        <li>Man Cave / She Shed</li>
        <li>BBQ / bar area</li>
        <li>Potting station</li>
        <li>Tool shed</li>
        <li>Pond / water feature</li>
        <li>Trees / wildlife areas</li>
       </div>
      </div>

      <div>
        <h3 className="text-2xl text-green-900 py-3">Wildlife matters</h3>
        <p className="text-gray-500">
          This is a bit of a plea from me. You share your garden with wildlife.
          Wildlife doesn’t just mean the sweet robins and hedgehogs, but
          insects, snails and spiders too. All of these little critters form
          part of a food chain. Spiders eat insects. Birds eat spiders.
          Hedgehogs sometimes eat baby birds.
        </p>
        <p className="py-3 text-gray-500">
          Try to tolerate the wildlife in your garden and for god’s sake, please
          don’t fill it with plastic. Plastic lawns should be banned in my
          opinion. I am tired of hearing about how low-maintenance they are.
          Real lawns are low maintenance! Who cares if it has a few dandelions
          (great for bees) or the dog wees in the same spot leaving it a bit
          bare. And let’s be clear, there is no such thing as a plastic ‘living’
          wall. These things will end up in landfill and they are damaging to
          produce. They leave you with a garden devoid of life. Think bigger
          picture – do you want the next generation to inherit a world without
          bees and butterflies? If the answer is no, then cross ‘astroturf’ off
          your life right now.
        </p>
        <p className="text-gray-500">
          You might want to keep your garden looking spic and span. There’s
          nothing wrong with that, but avoid any products for the garden with
          any kind of ‘-cides’ in them. Pesticides etc. This is poison. Please
          do not fill your garden with poison.
        </p>
        <img data-aos="fade-left"
          className="my-4"
          src="https://i.postimg.cc/Qxr62jTm/L9-VAmwb-TU9zstc-Ys7du9re.jpg"
          alt=""
        />
        <p className="text-center text-gray-500">
          Creating a garden that is welcoming for wildlife will offer a lot of
          joy. For you and the wildlife!
        </p>
      </div>

      <div>
        <h3 className="text-2xl text-green-900 py-3">Trees</h3>
        <p className="text-gray-500">
          Every garden, even a small one, should have a tree. My garden has six
          trees. We have three acers, an olive tree, a spruce (it comes indoors
          every year for Christmas) and a crab apple. You can grow trees in
          pots. Olives are great options for sunny gardens and acers like some
          shade. Fruit trees often come in dwarf varieties. Trees are really low
          maintenance as well, which is always a win!
        </p>
        <img data-aos="fade-right"
          className="my-4 w-full"
          src="https://i.postimg.cc/sg3ZdNmb/dshjzbvcxqa31.webp"
          alt=""
        />
        <p className="text-gray-500">
          Our little olive tree is very happy in his pot. As the tree grows
          bigger, we will need to move into a larger pot.
        </p>
      </div>

      <div>
        <h3 className="text-2xl text-green-900 py-3">
          Designing a garden – creating the zones
        </h3>
        <p className="text-gray-500">
          Below is a picture of my garden shortly after we moved in and then
          last summer. Despite being full of pots and seating now, it feels
          bigger. This is because the garden has been zoned into different
          sections.
        </p>
        <div className="py-4 flex gap-5">
          <img data-aos="fade-left" src="https://i.postimg.cc/wvH0ZpMZ/maxresdefault-1.jpg" alt="" />
        </div>
        <p className="text-center">
          The garden fills bigger now that it’s been broken into different areas
        </p>
        <p className="pb-3 text-gray-500">My garden rooms can roughly be described as:</p>
        <div className="text-gray-500">
          <li>Potting area (bottom patio)</li>
          <li>Family seating area (small patio with large table)</li>
          <li>Lawn and borders</li>
          <li>Sunny patio</li>
          <li>Veg patch / play area</li>
        </div>
      </div>

      <div>
        <h1 className="text-2xl text-green-900 py-3">Planning your planting</h1>
        <p className="text-gray-500">
          Right. You are now well on your way to designing a garden with
          different zones, so we are ready to plant! Accept that you will make
          mistakes in your planting and that is ok. Don’t be afraid to give
          something a go. The worst that can happen is the plant will not thrive
          but that doesn’t matter. Plants can be moved and if you end up simply
          not like something, just dig it up.
        </p>
        <img data-aos="fade-right"
          className="py-4"
          src="https://i.postimg.cc/BnpTbKnY/M4-W9f7iz68bh4-X5-Y6-QUW3-D.jpg"
          alt=""
        />
      </div>

      <div>
        <h3 className="text-2xl text-green-900 py-3">
          Designing a garden – planting considerations
        </h3>
        <h3 className="text-2xl text-green-900 py-4">Soil</h3>
        <p className="text-gray-500">
          The type of soil you have will affect what grows well. The RHS have
          the best guide for getting to grips with the type of soil you have.
          You can also test the ph of the soil, in order to see whether you have
          acid, neutral or alkaline soil. It’s helpful to know, because certain
          plants will need a particular type of soil. For example, rhododendrons
          and blueberries need acid soil. If you really want to grow these
          plants, but don’t have the right soil, you can grow them in pots using
          ericaceous compost.
        </p>
        <p className="py-3 text-gray-500">
          You can improve your soil by mulching it. We had really gloopy
          clay-like soil. There was no aeration because it had been hidden under
          ghastly plastic grass. However, mulching each year with bark has
          really improved the soil texture and the worms have been working hard
          to get the soil healthy again.
        </p>
        <h3 className="text-2xl text-green-900">Water</h3>
        <p className="py-3 text-gray-500">
          Plants need water. But some plants need lots and others not so much.
          How much rain your garden gets will affect your planting. For example,
          a hydrangea will thrive in a garden with plenty of moisture, but it
          will be rather unhappy in a hot, dry garden. Meanwhile, Mediterranean
          plants such as lavender and thyme will be in their element in gritty
          soil, with hardly any rain, but if they are in very moist, clay soil,
          they will become straggly.
        </p>
        <p className="text-gray-500">
          Talking of water, its a good idea to add a water butt into your
          design. These attach to guttering and collect rain water allowing you
          to water the garden as sustainably as possible. You might need to
          think about installing an outdoor tap too.
        </p>
        <h3 className="text-2xl text-green-900 py-4">Aspect</h3>
        <p className="text-gray-500">
          You’ve already established which parts of the garden are sunny and
          shady, so now you should keep this in mind when choosing plants.
        </p>
      </div>

      <div>
        <h3 className="text-2xl text-green-900 py-4">
          Designing a garden – choosing plants
        </h3>
        <p className="text-gray-500">
          Always keeping in mind the pointers above, lets get on to choosing
          some plants. Plants are absolutely key when designing a garden because
          what is a garden without plants?
        </p>
        <h3 className="text-2xl text-green-900 py-4">Climbers</h3>
        <p className="text-gray-500">
          I love to have climbers over fences and walls. Evergreen climbers will
          add year round interest. Many typical garden climbing plants are
          perennial (meaning they come back every year) but annuals such as
          sweet peas will quickly cover a fence.
        </p>
        <img data-aos="fade-left"
          className="py-4 "
          src="https://i.postimg.cc/7h41bM0R/perennial-flower-garden-layout-5219484-hero-98d6bf293bf84f2e9aff39481210681c.jpg"
          alt=""
        />
        <p className="text-center text-gray-500">
          Climbers cover this fence completely, creating a beautiful green box.
          Here we have a ivy with a rambling rose growing through it.
        </p>
      </div>

      <div>
        <h3 className="text-2xl text-green-900 py-4">Borders</h3>
        <p className="text-gray-500">
          Try to layer heights of plants. Big plants at the back and small,
          low-level plants at the front. Include some evergreen shrubs, or come
          winter the borders will look bare. Allow perennial plants (which come
          back each year) space to grow and establish themselves and fill the
          gaps with annuals (which last just one season). I mentioned before
          that my borders are too narrow which makes planting difficult. Try to
          make sure your borders are wide enough to allow for plants at
          different heights.
        </p>
        <p className="py-4 text-gray-500">
          Have fun experimenting with plants. You will learn far more by getting
          it wrong than by reading books and blogs.
        </p>
        <img data-aos="fade-right" src="https://i.postimg.cc/sXLXNVD4/maxresdefault-2.jpg" alt="" />
        <p className="py-4 text-center text-gray-500">
          The shady border in Spring 2020, before the climbers established. The
          border is quite slim, which makes planting different heights tricky.
          In time I will cut some turf from the front of the sleeper to add
          lower level planting to the border.
        </p>
      </div>

      <div>
        <h3 className="text-2xl text-green-900">Post</h3>
        <p className="py-4 text-gray-500">
          Pots offer lots of opportunity. They can brighten up patios and be
          rotated with the seasons. Planting in pots allows you to grow plants
          that may not be best suited to your soil, as you can personalise the
          planting mix to the plant. Even if you have no borders at all, a
          fabulous display of pots can be quite breathtaking.
        </p>
        <img data-aos="fade-left"
          className="w-full"
          src="https://i.postimg.cc/76T6jftY/image-6.jpg"
          alt=""
        />
        <p className="py-4 text-center text-gray-500">
          My front garden is just a small patio and a selection of pots. I have
          layered bulbs in a bulb lasagne for maximum impact in Spring.
        </p>
      </div>

      <div className="pb-4">
        <h3 className="text-2xl text-green-900">Recommended Gardening Books</h3>
        <p className="py-4 text-gray-500">
          I can’t possibly cover everything there is to designing a garden in
          one short blog, though I do intend to keep this particular blog
          updated with more tips and ideas as I continue on my gardening
          journey. In the meantime, the following books have been really useful
          to me as a beginner gardener. I still use them all regularly.
        </p>
        <img data-aos="fade-right"
          className="w-full lg:h-[600px] object-cover pb-4"
          src="https://i.postimg.cc/KzbwhWJk/img-1388-scaled.webp"
          alt=""
        />
        <li>
          Big Ideas Small Spaces – Kay Maguire & Tony Woods (I absolutely love
          this one)
        </li>
        <li>How to Create Your Garden – Adam Frost</li>
        <li>RHS Complete Gardener’s Manual</li>
        <li>The Urban Gardener – Matt James</li>
        <li>The Complete Gardener – Monty Don</li>
      </div>
      <div className="text-center mb-7">
        <button
          onClick={() => navigate(-1)}
          className="btn bg-amber-400 hover:bg-green-500 hover:text-white"
        >
          <GoArrowLeft size={22} />
          Go back
        </button>
      </div>
    </div>
  );
};

export default GardenDesign;
