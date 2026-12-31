import React from "react";
import Container from "../components/Container";
import Flex from "../components/Flex"

const Banner = () => {
  return <div className="bg-[#0A0F1C]">
<Container>
  <Flex>
 

  <div class="">
                <div class="pt-[110px] pl-[120px]">
                                <div class="w-[306px] h-[35px] border-[1px] border-black rounded-[999px]">
                                    <p class="bg-white-solid text-[#22C55E] text-[14px]  font-inter pl-[30px] pt-[6px] relative before:content-[''] before:absolute before:h-[8px] before:w-[8px] before:bg-[#22C55E] before:rounded before:top-[12.5px] before:left-[12px]" >Available for freelance & full-time roles</p>
                                </div>
                            </div>
                            <div class="">
                                <h1 class=" text-[68px] tracking-[-3%] leading-[108%] text-basw-[108%] pt-[68px] text-white pl-[120px] w-[635px] font-space-grotesk font-bold">Hi, I'm Al-Amin. I build full-stack 
                                    <span class="text-[#22C55E]">MERN</span>
                                    web apps.</h1>
                                    <p class="w-[680px] font-inter text-[19px] pl-[120px] text-[#94A3B8] pt-[28px]">Full-Stack Developer crafting fast, scalable and beautiful products with MongoDB, Express.js, React & Node.js — from pixel-perfect UI to secure REST/GraphQL APIs and cloud deployment.</p>
                                    <button class="flex">
                                        <ul class="bg-[#22C55E] w-[176px] h-[46px] rounded-[10px] mt-[36px] ml-[120px]">
                                            <li class="text-[#05130A] py-[12px] px[24px] text-[15px]font-inter font-semibold pr-[8px]">
                                                <a href="#">Hire Me </a>
                                                <i class=" fa-solid fa-arrow-right-long"></i> 
                                            </li>
                                        </ul>
                                        <ul class="bg-[#1A2235] border-[1px] border-[#243049] w-[119px] h-[48px] rounded-[10px] mt-[36px] ml-[16px]">
                                            <li class="text-white py-[12px] px[24px] text-[15px]font-inter font-semibold">
                                                <a href="#" class="">Let's Talk</a>
                                            </li>
                                        </ul>
                                        
                                    </button>
                            </div>
            </div>

            <div class="">
                <div class="mt-[204.5px] w-[498px] h-[45px] bg-[#1A2235] rounded-t-[18px] pl-[93px] relative before:content-[''] before:absolute before:h-[11px] before:w-[11px] before:bg-[#22C55E] before:rounded-[999%] before:top-[17px] before:left-[56px] after:content-[''] after:absolute after:h-[11px] after:w-[11px] after:bg-[#FFBD2E] after:rounded-[999%] after:top-[17px] after:left-[37px]">
                    <p class="text-[#94A3B8] pt-[12px] font-jetBrains-mono pl[93px] relative before:content-[''] before:absolute before:h-[11px] before:w-[11px] before:bg-[#FF5E57] before:rounded-[999%] before:top-[17px] before:left-[-78px]">developer.js</p>
                </div>
                      {/* <div class="w-[323px] bg-[#111827] h-[455px] "><pre>{`const developer = {
  name: 'Al-Amin',
  role: 'Full-Stack MERN Dev',
  stack: ['MongoDB', 'Express',
          'React', 'Node.js'],
  loves: 'clean code & coffee',
  hire: () => true
};`}</pre></div> */}

                </div>
     
  </Flex>
</Container>
  </div>;

};

export default Banner;
