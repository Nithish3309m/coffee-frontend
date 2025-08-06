import Carousel from 'react-bootstrap/Carousel';

export default function Carosal() {
    return (
        
        <Carousel>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src="/images/coffee-2.png"
                    alt="first slide"
                />
                <Carousel.Caption>
                    <h3>First slide label</h3>
                    <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100 "
                    src="/images/coffee-1.png"
                    alt="Second slide"
                />        <Carousel.Caption>
                    <h3>Second slide label</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </Carousel.Caption>
            </Carousel.Item>
            
        </Carousel>
    );
}

