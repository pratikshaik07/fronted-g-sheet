import React from 'react'

  const Footer = () => {
    return (
      <>
      <div>

        <div style={{backgroundColor:"black" ,color:"#fff",padding:"20px",  display:"flex", flexDirection:"row" ,justifyContent:"center", gap:"70px",marginTop:"20px"}}>

          <div>
            <img src="data:image/png;base64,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" alt="logo img" style={{height:"100px",marginTop:"20px"}} />
          </div>
          

          <div>
            <h1>Legal</h1>
            <p>Terms and Conditions <br />
            Privacy Center <br />
            Disclaimer <br />
            Caution Notice</p>
          </div>

  
          <div>
            <h1>zomato India</h1>
            <p>About zomato  <br />
          Zoamto Care <br />
            Careers <br />
            Our Golden Past <br />
          Responsible Disclosure</p>
          </div>

  
          <div>

            <h1> zomato hot meals </h1>
            <p>
            Menu <br />
          Order Lookup  <br />
          Gift Card  <br />
          Nutrition & Allergen
            </p>
          </div>
  

          <div>
            <h1>support </h1>
            <p>
  Get Help <br />
  Contact Us <br />
  zomato Feedback <br />
  Privacy Center
            </p>
          </div>


        </div>
      </div>
      </>
    )
  }

  export default Footer