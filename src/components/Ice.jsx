import React from 'react'
import "./Ice.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import { FaHeart } from "react-icons/fa";
import { CgSmileMouthOpen } from "react-icons/cg";
import { RiBearSmileLine } from "react-icons/ri";
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaHome } from "react-icons/fa";
const Ice = () => {
    return (

        <div className='background'>
{/* 
            <Navbar expand="lg" className="bg-body-tertiary navv">

                <Navbar.Brand href="#home">
                    <img src="https://boomerangicecreams.com/wp-content/uploads/2023/07/cropped-bomerang-site-icon.png" alt="Boomerang" className='imgg' /></Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#home">Home  <FaHome /></Nav.Link>
                        <Nav.Link href="#link">Contact  <BiSolidPhoneCall /> </Nav.Link>
                        <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                            <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.2">
                                Another action
                            </NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="#action/3.4">
                                Separated link
                            </NavDropdown.Item>
                        </NavDropdown>
                        <Button variant="success" className='btn'>Get <br /> Started</Button>
                    </Nav>
                </Navbar.Collapse>

            </Navbar> */}




            <div className='out'>
                <div className='parent'>
                    <div className='tasteha' >
                        <h2 >Taste Happines <CgSmileMouthOpen /> </h2>
                    </div>
                    <div className='child'>
                        <Card style={{ width: '18rem' }} className='card'>
                            <FaHeart className='heart' />
                            <Card.Img variant="top" src="https://boomerangicecreams.com/wp-content/uploads/2023/10/Economy-Range.webp" />
                            <Card.Body>
                                <Card.Title> Cup Ice</Card.Title>
                                <Card.Text>
                                    We specialize in providing an economical dessert solution that delivers exceptional taste and unparalleled quality, ensuring a perfect balance between affordability and satisfaction.
                                </Card.Text>
                            </Card.Body>
                            <ListGroup className="list-group-flush">
                                <ListGroup.Item>Economy Range</ListGroup.Item>
                                <ListGroup.Item>₹100</ListGroup.Item>
                                <ListGroup.Item>Birthday Special off 10%</ListGroup.Item>
                            </ListGroup>
                            <Card.Body>
                                <Card.Link href="#" className='text'>About Ice</Card.Link>
                                <Card.Link href="#" className='text'>About US</Card.Link>
                            </Card.Body>
                        </Card>


                        <Card style={{ width: '18rem' }} className='card'>
                            <FaHeart className='heart' />
                            <Card.Img variant="top" src="https://boomerangicecreams.com/wp-content/uploads/2023/10/Premium-Range.webp" />
                            <Card.Body>
                                <Card.Title>Brownie</Card.Title>
                                <Card.Text>
                                    We provide a selection of ice cream options made exclusively with 100% milk fat, offering a delightful variety of flavors that go above and beyond the expectations of a diverse range of consumers.
                                </Card.Text>
                            </Card.Body>
                            <ListGroup className="list-group-flush">
                                <ListGroup.Item>Premium Range</ListGroup.Item>
                                <ListGroup.Item>₹250</ListGroup.Item>
                                <ListGroup.Item>Birthday Special off 15%</ListGroup.Item>
                            </ListGroup>
                            <Card.Body>
                                <Card.Link href="#" className='text'>About Brownie</Card.Link>
                                <Card.Link href="#" className='text'>About US</Card.Link>
                            </Card.Body>
                        </Card>


                        <Card style={{ width: '18rem' }} className='card'>
                            <FaHeart className='heart' />
                            <Card.Img variant="top" src="https://boomerangicecreams.com/wp-content/uploads/2023/10/Exculsive-Range-1.webp" />
                            <Card.Body>
                                <Card.Title>Falooda</Card.Title>
                                <Card.Text>
                                    Enjoy our selection of award-winning ice creams, carefully made with the best ingredients. Treat your customers to a memorable and delightful sensory experience that will leave them wanting more.
                                </Card.Text>
                            </Card.Body>
                            <ListGroup className="list-group-flush">
                                <ListGroup.Item>Exclusive Range</ListGroup.Item>
                                <ListGroup.Item>₹300</ListGroup.Item>
                                <ListGroup.Item>Birthday Special off 30%</ListGroup.Item>
                            </ListGroup>
                            <Card.Body>
                                <Card.Link href="#" className='text'>About Faluda</Card.Link>
                                <Card.Link href="#" className='text'>About US</Card.Link>
                            </Card.Body>
                        </Card>


                        <Card style={{ width: '18rem' }} className='card'>
                            <FaHeart className='heart' />
                            <Card.Img variant="top" src="https://boomerangicecreams.com/wp-content/uploads/2023/10/Exculsive-Range.webp" />
                            <Card.Body>
                                <Card.Title> Ice</Card.Title>
                                <Card.Text>
                                    Discover the craftsmanship of our ice cream cakes and novelties, made with the freshest ingredients for delightful taste and quality. Customize your experience with ice cream shots and unique shapes. Indulge in our creations and savor the simplicity of pure enjoyment.
                                </Card.Text>
                            </Card.Body>
                            <ListGroup className="list-group-flush">
                                <ListGroup.Item>Novelty</ListGroup.Item>
                                <ListGroup.Item>₹80</ListGroup.Item>
                                <ListGroup.Item>Birthday Special off 5%</ListGroup.Item>
                            </ListGroup>
                            <Card.Body>
                                <Card.Link href="#" className='text'>About Ice</Card.Link>
                                <Card.Link href="#" className='text'>About US</Card.Link>
                            </Card.Body>
                        </Card>
                    </div>
                </div>
            </div>



            <div className='out'>
                <div className='parent'>
                    <div className='tasteha' >
                        <h2 >Taste Adventure <RiBearSmileLine /></h2>
                    </div>
                    <div className='child '>
                        <Card style={{ width: '18rem' }} className='card ab'>
                            <FaHeart className='heart' />
                            <Card.Img variant="top" src="https://boomerangicecreams.com/wp-content/uploads/2023/10/Pasters.webp" />
                            <Card.Body>
                                <Card.Title> Pastes</Card.Title>
                                <Card.Text>
                                    Our specially formulated semi-finished pastes are created to easily mix with ice cream bases, incorporating real fruits and natural ingredients. Enhance your ice cream creations with the authentic flavors and goodness of our fruit-based pastes.
                                </Card.Text>
                            </Card.Body>
                            <ListGroup className="list-group-flush">
                                <ListGroup.Item>Economy Range</ListGroup.Item>
                                <ListGroup.Item>₹200</ListGroup.Item>
                                <ListGroup.Item>Birthday Special off 20%</ListGroup.Item>
                            </ListGroup>
                            <Card.Body>
                                <Card.Link href="#" className='text'>About Pastes</Card.Link>
                                <Card.Link href="#" className='text'>About US</Card.Link>
                            </Card.Body>
                        </Card>


                        <Card style={{ width: '18rem' }} className='card ab'>
                            <FaHeart className='heart' />
                            <Card.Img variant="top" src="data:image/jpeg;base64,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" />
                            <Card.Body>
                                <Card.Title>Tiramisu</Card.Title>
                                <Card.Text>
                                    Tiramisu is an Italian dessert made of ladyfinger pastries (savoiardi) dipped in coffee, layered with a whipped mixture of egg yolks, sugar, and mascarpone
                                </Card.Text>
                            </Card.Body>
                            <ListGroup className="list-group-flush">
                                <ListGroup.Item>Premium Range</ListGroup.Item>
                                <ListGroup.Item>₹300</ListGroup.Item>
                                <ListGroup.Item>Birthday Special off 30%</ListGroup.Item>
                            </ListGroup>
                            <Card.Body>
                                <Card.Link href="#" className='text'>About Tiramisu</Card.Link>
                                <Card.Link href="#" className='text'>About US</Card.Link>
                            </Card.Body>
                        </Card>


                        <Card style={{ width: '18rem' }} className='card ab'>
                            <FaHeart className='heart' />
                            <Card.Img variant="top" src="https://www.lakeland.co.uk/inspiration/wp-content/uploads/2022/06/Victoria-Sponge_2-395x395.jpg" />
                            <Card.Body>
                                <Card.Title>Victoria Sponge Cake</Card.Title>
                                <Card.Text>
                                    Sponge cakes became the cake recognized today when bakers started using beaten eggs as a rising agent in the mid-19th century. The Victorian creation of bakin
                                </Card.Text>
                            </Card.Body>
                            <ListGroup className="list-group-flush">
                                <ListGroup.Item>Exclusive Range</ListGroup.Item>
                                <ListGroup.Item>₹350</ListGroup.Item>
                                <ListGroup.Item>Birthday Special off 30%</ListGroup.Item>
                            </ListGroup>
                            <Card.Body>
                                <Card.Link href="#" className='text'>About cake</Card.Link>
                                <Card.Link href="#" className='text'>About US</Card.Link>
                            </Card.Body>
                        </Card>


                        <Card style={{ width: '18rem' }} className='card ab'>
                            <FaHeart className='heart' />
                            <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSOPa74qASsdha254Ajh1tc52aJZnz8fRQ5A&s" />
                            <Card.Body>
                                <Card.Title> Sakura Cake</Card.Title>
                                <Card.Text>
                                    This sakura cherry blossom swiss roll recipe uses sakura-infused bean paste for a sweet, slightly floral flavour reminiscent of Japanese springtime.
                                </Card.Text>
                            </Card.Body>
                            <ListGroup className="list-group-flush">
                                <ListGroup.Item>Sakura cake</ListGroup.Item>
                                <ListGroup.Item>₹400</ListGroup.Item>
                                <ListGroup.Item>Birthday Special off 50%</ListGroup.Item>
                            </ListGroup>
                            <Card.Body>
                                <Card.Link href="#" className='text'>About Cake</Card.Link>
                                <Card.Link href="#" className='text'>About US</Card.Link>
                            </Card.Body>
                        </Card>
                    </div>
                </div>
            </div>






        </div>
    )
}

export default Ice
