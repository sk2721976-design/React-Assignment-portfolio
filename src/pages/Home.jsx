const Home=()=> {
  return (
    <div className="page-container">
      <div className="home-container">
        
        {/* Left Side: Picture */}
        <div className="left-side">
          {/* Replace this URL with your actual image path or import an image */}
          <img 
            src="https://instagram.fkhi28-1.fna.fbcdn.net/v/t51.82787-19/773519852_18129260752692968_5927670851610956438_n.jpg?_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=GOz5Gi7oZjRzd2hAAJZStb87UUNSbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=apiLcsOoIc0Q7kNvwELXovU&_nc_oc=AdqUsu9aPc2pB8lxz57wN4m5jjbj58Ai12Qtn6hcOpBTOSlkY1bUoqj__sdt3-dgtoA&_nc_zt=24&_nc_ht=instagram.fkhi28-1.fna&_nc_gid=JbVdnjWf86y3cZSg7hH6bw&_nc_ss=7baaf&oh=00_AQSFFCdxc_1xfNisAhS-qJrIsuE3H8S9WNI453arqy2drA&oe=6AFBA3FD" 
            alt="Muhammad Saad" 
          />
        </div>

        {/* Right Side: Introduction */}
        <div className="right-side">
          <h1>Hi, I'm Muhammad Saad</h1>
          <p>
            I am a student of Artificial Intelligence and a passionate web developer. 
            I specialize in building dynamic, responsive web applications using JavaScript, React, 
            Node.js, and Firebase. Welcome to my portfolio!
          </p>
        </div>

      </div>
    </div>
  );
}

export default Home;