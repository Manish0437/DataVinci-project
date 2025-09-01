// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";


// function SampleNextArrow(props) {
//   const { className,style,onClick } = props;
//   return (
//     <button className={className} onClick={onClick} style={{ ...style,width: "70px", height: "120px", backgroundColor: "red", border: "none",
//         borderRadius: "4px",
//         cursor: "pointer",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         zIndex: 2}}>
//       <img src="/next-button-icon.png" alt="Next" style={{ width: "18px", height: "40px" }}/>
//     </button>
//   );
// }

// function SamplePrevArrow(props) {
//   const { className, style, onClick } = props;
//   return (
//     <button
//       className={className}
//       style={{ ...style, display: "block", background: "green",width: "70px", 
//         height: "120px",
//         border: "none",
//         borderRadius: "4px",
//         cursor: "pointer",
//         zIndex: 2 }}
//       onClick={onClick}
//     >
//       <img src="/previous-button-icon.png" alt="Previous" style={{ width: "18px", height: "40px" }}/>
//     </button>
//   );
// }

// function ImageSlider () {
//   const settings = {
//     dots: false,
//     infinite: true,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     nextArrow: <SampleNextArrow />,
//     prevArrow: <SamplePrevArrow />
//   };
//   return (
//     <div className="slider-container" style={{width:"80%", margin: "auto"}}>
//       <Slider {...settings}>
//         <div>
//           <h3 style={{color:"black"}}>1</h3>
//         </div>
//         <div>
//           <h3 style={{color:"black"}}>2</h3>
//         </div>
//         <div>
//           <img src="/main-img-1.png" className="slider-image" alt="Slider-Image-1" style={{ width: "300px",margin:"auto" }}/>
//         </div>
//         <div>
//           <h3 style={{color:"black"}}>3</h3>
//         </div>
//         <div>
//           <h3 style={{color:"black"}}>4</h3>
//         </div>
//       </Slider>
//     </div>
//   );
// }

// export default ImageSlider;


import './ImageSlider.css';



const ImageSlider = () => {
  return (
    <div style={{display:"flex",justifyContent:"start",flexDirection:"column"}}>
    <img src="/slider-img-cont.png" alt="Slider" className="slider-image"/>

    <div style={{display:"grid",gridTemplateColumns:"repeat(2,auto)",gap:"10px",width:"90%",margin:"0px auto"}}>
      <img src="/item-1.png" alt="Item 1" style={{width:"100%",height:"200px"}}/>
      <img src="/item-2.png" alt="Item 2" style={{width:"100%",height:"200px"}}/>
      <img src="/item-3.jpg" alt="Item 3" style={{
      gridColumn: "1 / 3", backgroundColor: "red", width:"100%",height:"200px"
    }}/>
      <img src="/item-4.png" alt="Item 4" style={{width:"100%",height:"200px"}}/>
      <img src="/item-5.png" alt="Item 5" style={{width:"100%",height:"200px"}}/>
      <img src="/item-6.png" alt="Item 6" style={{width:"100%",height:"200px"}}/>
      <img src="/item-7.png" alt="Item 7" style={{width:"100%",height:"200px"}}/>
    </div>
    </div>
  )
}

export default ImageSlider;