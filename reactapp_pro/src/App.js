import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Container, Row, Col, Alert } from 'react-bootstrap';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image';

// Variable for your first name (change this to your actual name)
const firstName = "John"; // Change this to your name or leave empty string ""

function App() {
  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-lg">
            <Card.Body>
              <Image />
              <Card.Title>
                <Name />
              </Card.Title>
              <Card.Subtitle className="mb-2">
                <Price />
              </Card.Subtitle>
              <Card.Text>
                <Description />
              </Card.Text>
            </Card.Body>
          </Card>
          
          {/* Greeting message */}
          <Alert variant="success" className="mt-4 text-center">
            <h4>
              Hello, {firstName ? firstName : "there"}!
              {firstName && (
                <span role="img" aria-label="wave"> 👋</span>
              )}
            </h4>
            {firstName && (
              <div className="mt-2">
                <p>Welcome back! We hope you enjoy our product recommendations.</p>
                <img 
                  src="https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=200&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" 
                  alt="Welcome"
                  style={{ width: '100px', height: '100px', borderRadius: '50%' }}
                  className="mt-2"
                />
              </div>
            )}
          </Alert>
        </Col>
      </Row>
    </Container>
  );
}

export default App;