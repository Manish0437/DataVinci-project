import "./Summary.css";
import Popup from 'reactjs-popup';

const Summary = () => {
  return (
    <div className="summary-container">
      <div style={{ color: "#313131", paddingLeft: "12px" }}>
        <h1
          style={{
            fontFamily: "Segoe UI",
            fontWeight: 400,
            fontStyle: "Regular",
            fontSize: "40px",
            leadingTrim: "NONE",
            lineHeight: "48px",
          }}
        >
          Manuka Honey
        </h1>
        <h1
          style={{
            fontFamily: "Segoe UI",
            fontWeight: 400,
            fontStyle: "Regular",
            fontSize: "38.28px",
            leadingTrim: "NONE",
            lineHeight: "48px",
            letterSpacing: "0%",
            verticalAlign: "middle",
          }}
        >
          UMF<sup style={{ fontSize: "18px" }}>TM</sup>{" "}
          <span style={{ fontSize: "56.13px" }}>24+</span>
        </h1>
        <h1
          style={{
            fontFamily: "Segoe UI",
            fontWeight: 400,
            fontStyle: "Regular",
            fontSize: "40px",
            leadingTrim: "NONE",
            lineHeight: "48px",
            letterSpacing: "0%",
            verticalAlign: "middle",
          }}
        >
          MGO <span style={{ fontSize: "50.74px" }}>1122+</span>
        </h1>
      </div>
      <Popup trigger={
      <div
        style={{
          color: "#666666",
          backgroundColor: "#66666626",
          fontSize: "13.89px",
          fontWeight: "400",
          fontFamily: "Segoe UI",
          lineHeight: "25px",
          verticalAlign: "middle",
          borderRadius: "99px",
          display: "flex",
          padding: "6px 12px",
          cursor: "pointer",
          alignItems: "center",
          justifyContent: "center",
          width: "196px",
          marginLeft: "12px",
        }}
        className="hover-info-cont"
      >
        <span>
          <img src="/info.png" alt="info" style={{ marginRight: "10px" }} />
        </span>
        <p>What is UMF and MGO?</p>
      </div>
      } position="bottom left">
        <div className="popup-content">
          <img src="/hover-image.png" alt="hover" style={{ width: "300px", height: "300px" }} />
        </div>
      </Popup>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingLeft: "12px",
        }}
      >
        <p style={{ color: "#313131" }}>The Optimiser</p>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src="/likes-cont.png"
            alt="likes"
            style={{ marginRight: "10px" }}
          />
          <p style={{ fontSize: "12px", color: "#313131" }}>825 REVIEWS</p>
        </div>
      </div>
      <p style={{ color: "#313131", marginLeft: "12px" }}>
        For those times in life when quality comes first. This pure UMF™ 24+
        Manuka Honey is powerfully active, sourced from wild and rugged
        locations around Aotearoa New Zealand and great for almost all uses. It
        has a full, delicious flavour and your body will love you for it.
      </p>
      <div>
        <img src="/cert-1.png" className="cert" alt="cert-1" />
        <img src="/cert-2.png" className="cert" alt="cert-2" />
        <img src="/cert-3.png" className="cert" alt="cert-3" />
        <img src="/cert-4.png" className="cert" alt="cert-4" />
        <img src="/cert-5.png" className="cert" alt="cert-5" />
        <img src="/cert-6.png" className="cert" alt="cert-6" />
      </div>
      <p
        style={{
          fontFamily: "Segoe UI",
          fontWeight: 400,
          fontStyle: "Regular",
          fontSize: "14px",
          leadingTrim: "NONE",
          lineHeight: "21px",
          letterSpacing: "1.5px",
          verticalAlign: "middle",
          textTransform: "uppercase",
          color: "#313131",
          marginLeft: "12px",
        }}
      >
        Size (Select One)
      </p>
      <p
        style={{
          fontFamily: "Segoe UI",
          fontWeight: 400,
          fontStyle: "Regular",
          fontSize: "18px",
          leadingTrim: "NONE",
          lineHeight: "23.94px",
          letterSpacing: "0%",
          verticalAlign: "middle",
          color: "#313131",
          marginLeft: "12px",
        }}
      >
        Variant: 125g | 4.4oz
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          margin: "auto",
        }}
      >
        <img
          src="/select-img-1.png"
          alt="select-img-1g"
          style={{
            angle: "0deg",
            opacity: 1,
            top: "79.44px",
            borderRadius: "25px",
            borderWidth: "1px",
            border: "1px solid #E87722",
          }}
          className="select-img"
        />
        <img
          src="/select-img-2.png"
          alt="select-img-2g"
          className="select-img"
        />
        <img
          src="/select-img-3.png"
          alt="select-img-3g"
          className="select-img"
        />
        <img
          src="/select-img-4.png"
          alt="select-img-4g"
          className="select-img"
        />
        <img
          src="/select-img-5.png"
          alt="select-img-5g"
          className="select-img"
        />
        <img
          src="/select-img-6.png"
          alt="select-img-6g"
          className="select-img"
        />
        <img
          src="/select-img-7.png"
          alt="select-img-7g"
          className="select-img"
        />
      </div>

      <p
        style={{
          fontFamily: "Segoe UI",
          fontWeight: 400,
          fontStyle: "Regular",
          fontSize: "14px",
          leadingTrim: "NONE",
          lineHeight: "18.62px",
          letterSpacing: "1.5px",
          verticalAlign: "middle",
          color: "#313131",
          marginLeft: "12px",
        }}
      >
        PAYMENT OPTIONS (SELECT ONE)
      </p>
      <div
        style={{
          backgroundColor: "#F2F2F2",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            gap: "20px",
            paddingBottom: "20px",
            borderRadius: "25px",
          }}
          className="payment-options-cont"
        >
          <button
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              width: "287.5px",
              height: "64.8px",
              margin: "auto",
              borderRadius: "50px",
              backgroundColor: "#F1B434",
              color: "#FFF4E9",
              cursor: "pointer",
            }}
          >
            <div>
              One-time
              <br />
              purchase
            </div>
            <div>
              $55.88
              <br />
              USD
            </div>
          </button>
          <button
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              width: "287.5px",
              height: "64.8px",
              margin: "auto",
              borderRadius: "50px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #F1B434",
              cursor: "pointer",
              color: "black",
              padding: "0 30px",
            }}
          >
            <div>
              Subscribe & save
              <br />
              20%
            </div>
            <div style={{ marginLeft: "12px" }}>
              $44.70
              <br />
              USD
            </div>
          </button>
        </div>
        <p style={{ color: "#313131" }}>
          <img src="/sub-icon.png" alt="sub-icon" /> What is a Subscription?
        </p>
      </div>
      <p style={{ color: "#313131" }}>SELECT QUANTITY</p>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <button
          style={{
            borderRadius: "50px",
            color: "white",
            backgroundColor: "#F1B434",
            padding: "10px 40px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width:"100%"
          }}
        >
          - 1 +
        </button>
        <button
          style={{
            borderRadius: "50px",
            backgroundColor: "#313131",
            color: "#FFFFFF",
            padding: "10px 15px",
            cursor: "pointer",
            width:"115%",
            fontSize:"14px"
          }}
        >
          ADD TO CART
        </button>
      </div>
      <p
        style={{
          margin: "auto",
          color: "#313131",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          justifyContent: "center",
          marginTop:"50px",
        }}
      >
        <img src="/previous-button-icon.png" alt="prev-icon" /> Beauty Bundle{" "}
        <img src="/next-button-icon.png" alt="next-button-icon" />
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <img
            src="/bb-item-1.png"
            alt="bb-item-1"
            style={{ width: "94.67px", height: "94.67px" }}
          />
          <p
            style={{
              color: "#313131",
              fontFamily: "Segoe UI",
              fontWeight: 600,
              fontStyle: "Semibold",
              fontSize: "18px",
              leadingTrim: "NONE",
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              verticalAlign: "middle",
            }}
          >
            UMF 20+
          </p>
          <select
            style={{
              backgroundColor: "white",
              borderRadius: "15px",
              border: "1px solid #CECECE",
              cursor: "pointer",
              color: "#313131",
              padding:"10px 15px"
            }}
          >
            <option style={{ color: "#313131" }}>250g</option>
          </select>
        </div>
        <p style={{ color: "#313131" }}>+</p>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <img
            src="/bb-item-2.png"
            alt="bb-item-2"
            style={{ width: "94.67px", height: "94.67px" }}
          />
          <p
            style={{
              color: "#313131",
              fontFamily: "Segoe UI",
              fontWeight: 600,
              fontStyle: "Semibold",
              fontSize: "18px",
              leadingTrim: "NONE",
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              verticalAlign: "middle",
            }}
          >
            UMF 24+
          </p>
          <select
            style={{
              backgroundColor: "white",
              borderRadius: "15px",
              border: "1px solid #CECECE",
              cursor: "pointer",
              color: "#313131",
              padding:"10px 15px"
            }}
          >
            <option style={{ color: "#313131" }}>250g</option>
          </select>
        </div>
        <p style={{ color: "#313131" }}>+</p>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <img
            src="/bb-item-3.png"
            alt="bb-item-3"
            style={{ width: "94.67px", height: "94.67px" }}
          />
          <p
            style={{
              color: "#313131",
              fontFamily: "Segoe UI",
              fontWeight: 600,
              fontStyle: "Semibold",
              fontSize: "18px",
              leadingTrim: "NONE",
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              verticalAlign: "middle",
            }}
          >
            Wooden
            <br />
            Spoon
          </p>
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:"10px"}}>
            <p><del style={{fontSize:"14px",color:"#313131"}}>$478.75 USD</del> <span style={{fontSize:"18px",color:"#313131"}}>$430.88 USD</span> <span style={{color:"#09801A"}}>Save 10%</span></p>
            <button style={{backgroundColor:"#313131",color:"white", borderRadius:"50px",padding:" 10px 40px"}}>ADD BUNDLE TO CART</button>
        </div>
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"row",gap:"10px"}}>
            <img src="/color-club.png" alt="color-club" style={{width:"40px",height:"39.1px"}} />
            <p style={{fontSize:"14px",color:"#313131"}}>Colourclub members earn up to</p>
            <p style={{color:"#F39C12",fontSize:"18px"}}>56</p>
            <p style={{color:"#313131"}}>reward points when buy this item. Sign up or log in</p>
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"row",gap:"10px"}}>
            <p style={{fontSize:"14px",color:"#313131"}}>DELIVERY <br /> FREE DELIVERY ON ORDERS OVER $30</p>
            <p style={{fontSize:"14px",color:"#313131"}}>ESTIMATED DELIVERY DATE: <br /> Jun 9 - Jun 13 to</p>
        </div>
        <hr />
        <p style={{fontSize:"14px",color:"#313131"}}>AFTER PAY</p>
        <p style={{fontSize:"14px",color:"#313131",display:"flex",alignItems:"center"}}>or 4 interest-free payments of $13.97 with Afterpay<img src="/dollar-icon.png" alt="dollar-icon" style={{backgroundColor:"#00D633",color:"white",padding:"5px",borderRadius:"5px",margin:"10px"}}/> <span style={{fontWeight:"bold"}}>Afterpay</span><img src="/info.png" alt="info-icon"/></p>
        <hr />
        <p style={{fontSize:"14px",color:"#313131"}}>UMF<sup>TM</sup> SCALE</p>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"row",gap:"10px",flexWrap:"wrap"}}>
            <p style={{fontSize:"14px",color:"#313131",borderBottom:"1px solid #E87722"}}>UMF<sup>TM</sup> 10+</p>
            <p style={{fontSize:"14px",color:"#313131",borderBottom:"1px solid #E10600"}}>UMF<sup>TM</sup> 15+</p>
            <p style={{fontSize:"14px",color:"#313131",borderBottom:"1px solid #CE0F69"}}>UMF<sup>TM</sup> 20+</p>
            <p style={{fontSize:"14px",color:"#313131",borderBottom:"1px solid #830065", color:"#830065"}}>UMF<sup>TM</sup> 24+</p>
            <p style={{fontSize:"14px",color:"#313131",borderBottom:"1px solid #0085CA"}}>UMF<sup>TM</sup> 26+</p>
            <p style={{fontSize:"14px",color:"#313131",borderBottom:"1px solid #3BAD4E"}}>UMF<sup>TM</sup> 28+</p>
            <p style={{fontSize:"14px",color:"#313131",borderBottom:"1px solid #203E96"}}>UMF<sup>TM</sup> 30+</p>
        </div>
        <p style={{fontSize:"14px",color:"#313131"}}>TASTE PROFILE</p>
        <hr style={{backgroundImage: "linear-gradient(90deg, #E87722 0%, #E10600 28%, #CE0F69 42%, #830065 57%, #0085CA 71%, #3BAD4E 85%, #203E96 100%)",height: "2px",width: "85%"}} />
        {/* <input type="range" min="1" max="100" value="50" className="color-range" style={{backgroundImage: "linear-gradient(90deg, #E87722 0%, #E10600 28%, #CE0F69 42%, #830065 57%, #0085CA 71%, #3BAD4E 85%, #203E96 100%)",height: "2px",width: "85%"}}/> */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexDirection:"row",gap:"10px"}}>
            <p style={{fontSize:"14px",color:"#313131"}}>Clean & Intense</p>
            <p style={{fontSize:"14px",color:"#313131"}}>Bold & Intense</p>
        </div>
    </div>
  );
};

export default Summary;
