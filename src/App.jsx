import React, {useState} from "react";
import "./App.css";
import { motion } from "framer-motion";
import { FaHeart, FaBars } from "react-icons/fa";


import img0 from "./Sara.jpeg";
import img1 from "./sara2.jpeg";
import img2 from "./sara3.jpg";
import img3 from "./sara7.jpg";
import img4 from "./sara8.jpg";
import img5 from "./sara9.jpg";
import img6 from "./sara1.jpg";
import img7 from "./saransh1.jpeg";
import img8 from "./saransh2.jpeg";
import img9 from "./saransh3.jpeg";
import img10 from "./saransh4.jpeg";
import img11 from "./saransh5.jpeg";
import img12 from "./saransh6.jpeg";

function App(){

const [menuOpen,setMenuOpen] = useState(false);

const lovePoints = [
"Your little mood swings and cute tantrums.",
"The support you always provide me",
"Your caring nature and the way you worry about little things.",
"Your eyes and the way they express so much without words.",
"Your personality, which makes you different from everyone else.",
"The way you talk, even your random conversations.",
"Your voice, especially when you're happy.",
"Your honesty and the way you see things😉"
];

return(

<div className="container">

{/* NAVBAR */}

<nav className="navbar">

<div className="logo">
<FaHeart className="nav-heart"/> Saru
</div>

<div className="menu-icon" onClick={()=>setMenuOpen(!menuOpen)}>
<FaBars/>
</div>

<ul className={menuOpen ? "nav-links active":"nav-links"}>

<li><a href="#home" onClick={()=>setMenuOpen(false)}>Home</a></li>
<li><a href="#about">About</a></li>
<li><a href="#gallery">Gallery</a></li>
<li><a href="#love">Love</a></li>
<li><a href="#message">Message</a></li>

</ul>

</nav>



{/* FLOATING HEARTS */}

<div className="hearts">
<FaHeart/><FaHeart/><FaHeart/><FaHeart/><FaHeart/>
</div>



{/* HERO */}

<section id="home" className="hero">

<motion.div
className="hero-left"
initial={{opacity:0,x:-60}}
animate={{opacity:1,x:0}}
transition={{duration:1}}
>

<h1>Sara Rawat ❤️</h1>

<p>
Some people enter your life quietly and somehow become
the most beautiful part of it.
For me, that person is you.
</p>

</motion.div>

<motion.div
className="hero-right"
initial={{opacity:0,scale:0.8}}
animate={{opacity:1,scale:1}}
transition={{duration:1}}
>

<img src={img0} alt="Aanchal"/>

</motion.div>

</section>



{/* ABOUT */}

<section id="about" className="about">

<h2>About You</h2>

<p>
Ki na dekha karo apni nighaon se khud ko
tumhe heera bhi pathar lagega..!!

</p>

<p>
Kehte hounge log chand ka tukda ho tum , Meri nighaon se dekh khud ko tumhe chand bhi tumhara tukda lagega..!! ✨❤️
</p>

</section>



{/* GALLERY */}

<section id="gallery" className="gallery">
  <h2>Cutiee Saru ❤️ </h2>

<div className="gallery-grid">
 <motion.img whileHover={{scale:1.1}} src={img5} alt=""/>
 <motion.img whileHover={{scale:1.1}} src={img6} alt=""/>
<motion.img whileHover={{scale:1.1}} src={img1} alt=""/>
<motion.img whileHover={{scale:1.1}} src={img2} alt=""/>



</div> <br/> <br/>

<h2>Our Beautiful Moments Together</h2>

<div className="gallery-grid">

<motion.img whileHover={{scale:1.1}} src={img7} alt=""/>
<motion.img whileHover={{scale:1.1}} src={img11} alt=""/>
<motion.img whileHover={{scale:1.1}} src={img9} alt=""/>
<motion.img whileHover={{scale:1.1}} src={img4} alt=""/>


</div>

</section>



{/* LOVE */}

<section id="love" className="love">

<h2>Things I Love About You</h2>

<div className="love-grid">

{lovePoints.map((item,index)=>(
<motion.div
className="love-card"
key={index}
whileHover={{scale:1.05}}
>

<FaHeart className="heart-icon"/>

<p>{item}</p>

</motion.div>
))}

</div>

</section>



{/* MESSAGE */}

<section id="message" className="message">

<h2>A Small Message For You</h2>

<p>
Janamdivas ki hardik shubhkamnaye to youuuu saruuuuu you are the bestttttestttt person in my life jiske pass mai kabhi bhi message kar deta hun kabhi bhi call kr deta hun humesha tum bhale hee thoda gussa ho jaati ho butt fir baad mai ache se bhi pyaar se baat karti ho starting m mere birthday se start hua tha aur aaj 1 saal ho gya pata hee nahi chala tumne humesha mere ko motivate kiya hai humesha bola hai yk ek bar papa bol rahe the iske baski nahi h aur tumne bola tha nahi uncle kar legaaaa woh baat maine sab ko batayi thiiii ki saraaaa ne mujhe aisa bola hai aur bhi bhot sari baaate mujhe achi lagti h but sabse jyada acha lagta h jab tum bolti ho ki nahi yarrrrrrrrrrr keseee bolreeeeee, thikkkkk hhh mai ni aari firrrr, toh mat karo na baat, nah yaar tum ache insan nahi ho bhale hee kuch bhi bole koi but always remember ki there Is someone who always protect you when jab koi tumhare ko support nahi karega samjhega nahi likhta rahunga toh line kam pad jayegi message nahi par rukna toh padega na aur baaki tum ho toh best yaad rakhna Ksii ke liye nahi toh humare liye toh hoo abhi tum pata nahi ye sab kesa lagega at the last happiest birthday yaarrrrrrrrrrrr saruuuuuuuuuuuuuu 
🫶🏻🎀🎂
</p> <br/> <br/>
<p>
I made this small website because sometimes a message
isn't enough to explain how special someone is...!🤌❤️
</p><br/><br/><br/>
<p className="sign">— Made with love by Ansh Sharma❤️</p>

</section>

</div>

)

}

export default App;