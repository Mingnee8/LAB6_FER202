import React from 'react';
import { Carousel } from 'react-bootstrap';

export default function Home() {
  return (
    <div>
      <Carousel className="home-carousel">
        <Carousel.Item>
          <img className="d-block w-100" src="images/slide1.jpg" alt="First slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="images/slide2.jpg" alt="Second slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="images/slide3.jpg" alt="Third slide" />
        </Carousel.Item>
      </Carousel>

      <div className="menu-images mt-4">
        <img src="images/menu-01.jpg" alt="Menu 1" />
        <img src="images/menu-02.jpg" alt="Menu 2" />
        <img src="images/menu-03.jpg" alt="Menu 3" />
        <img src="images/menu-04.jpg" alt="Menu 4" />
        <img src="images/menu-05.jpg" alt="Menu 5" />
        <img src="images/menu-06.jpg" alt="Menu 6" />
      </div>
      <h4 className="text-danger">This is Home Page</h4>
    </div>
  );
}
