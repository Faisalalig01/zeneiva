import { useLocation } from "react-router-dom";
import { disablePageScroll, enablePageScroll } from "scroll-lock";

import { brainwave } from "../assets";
import { navigation } from "../constants";
import Button from "./Button";
import MenuSvg from "../assets/svg/MenuSvg";
import { HamburgerMenu } from "./design/Header";
import { useState } from "react";

const Header = () => {
  const pathname = useLocation();
  const [openNavigation, setOpenNavigation] = useState(false);
  const [openDemo, setOpenDemo] = useState(false);

  const toggleNavigation = () => {
    if (openNavigation) {
      setOpenNavigation(false);
      enablePageScroll();
    } else {
      setOpenNavigation(true);
      disablePageScroll();
    }
  };

  const handleClick = () => {
    if (!openNavigation) return;

    enablePageScroll();
    setOpenNavigation(false);
  };

  return (
      <>
        {/* NAVBAR */}
        <div
            className={`fixed top-0 left-0 w-full z-50 border-b border-n-6 lg:bg-n-8/90 lg:backdrop-blur-sm ${
                openNavigation ? "bg-n-8" : "bg-n-8/90 backdrop-blur-sm"
            }`}
        >
          <div className="flex items-center px-5 lg:px-7.5 xl:px-10 max-lg:py-4">
            <a className="block w-[12rem] xl:mr-8" href="#hero">
              <img src={brainwave} width={190} height={40} alt="Brainwave" />
            </a>

            <nav
                className={`${
                    openNavigation ? "flex" : "hidden"
                } fixed top-[5rem] left-0 right-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent`}
            >
              <div className="relative z-2 flex flex-col items-center justify-center m-auto lg:flex-row">
                {navigation.map((item) => (
                    <a
                        key={item.id}
                        href={item.url}
                        onClick={handleClick}
                        className={`block relative font-code text-2xl uppercase text-n-1 transition-colors hover:text-color-1 ${
                            item.onlyMobile ? "lg:hidden" : ""
                        } px-6 py-6 md:py-8 lg:-mr-0.25 lg:text-xs lg:font-semibold ${
                            item.url === pathname.hash
                                ? "z-2 lg:text-n-1"
                                : "lg:text-n-1/50"
                        } lg:leading-5 lg:hover:text-n-1 xl:px-12`}
                    >
                      {item.title}
                    </a>
                ))}
              </div>

              <HamburgerMenu />
            </nav>

            {/* CTA BUTTON */}
            <Button
                className="hidden lg:flex ml-auto"
                onClick={() => setOpenDemo(true)}
            >
              Request Demo
            </Button>

            {/* MOBILE MENU BUTTON */}
            <Button
                className="ml-auto lg:hidden"
                px="px-3"
                onClick={toggleNavigation}
            >
              <MenuSvg openNavigation={openNavigation} />
            </Button>
          </div>
        </div>

        {/* ✅ MODAL (CORRECT POSITION) */}
        {openDemo && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70">
              <div className="bg-n-8 p-6 rounded-xl w-[90%] max-w-md relative">

                {/* Close Button */}
                <button
                    onClick={() => setOpenDemo(false)}
                    className="absolute top-3 right-3 text-n-1"
                >
                  ✕
                </button>

                {/* Title */}
                <h2 className="text-xl font-semibold mb-4 text-n-1">
                  Request a Demo
                </h2>

                {/* Form */}
                <form
                    action="https://formsubmit.co/faisalalig.outlook@email.com"
                    method="POST"
                    className="flex flex-col gap-3"
                >
                  <input
                      type="hidden"
                      name="_subject"
                      value="New Demo Request"
                  />

                  <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      required
                      className="p-3 rounded-lg bg-n-7 text-n-1"
                  />

                  <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                      className="p-3 rounded-lg bg-n-7 text-n-1"
                  />

                  <textarea
                      name="message"
                      placeholder="What type of calls do you want to automate?"
                      className="p-3 rounded-lg bg-n-7 text-n-1"
                  />

                  <button
                      type="submit"
                      className="mt-2 p-3 rounded-lg bg-color-1 text-black font-semibold"
                  >
                    Submit Request
                  </button>
                </form>
              </div>
            </div>
        )}
      </>
  );
};

export default Header;