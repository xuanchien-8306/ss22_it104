import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

export default function B3() {
  return (
    <div className="d-flex gap-3">
      {/* Card 1 */}
      <Card style={{ width: '18rem' }}>
        <Card.Img 
          variant="top" 
          src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcR-8Tiz8gXrrepy2QqcD4fHPF4beAWPhlCTm6Is44tbGGNHnA6d"
          style={{ height: "200px", objectFit: "cover" }}
        />
        <Card.Body className="text-center">
          <Card.Title>MacBook Air 2018</Card.Title>
          <Card.Text>
            The reason I am selling the machine is because it is too much power for what I need
          </Card.Text>
          <div className="d-flex justify-content-between align-items-center">
            <Button variant="primary">Xem chi tiết</Button>
            <p className="mb-0">30.000.000 đ</p>
          </div>
        </Card.Body>
      </Card>

      {/* Card 2 */}
      <Card style={{ width: '18rem' }}>
        <Card.Img 
          variant="top" 
          src="https://toplistdanang.com/wp-content/uploads/2020/03/macbook-da-nang.jpg1_.jpg"
          style={{ height: "200px", objectFit: "cover" }}
        />
        <Card.Body className="text-center">
          <Card.Title>MacBook Pro 2019</Card.Title>
          <Card.Text>
            The reason I am selling the machine is because it is too much power for what I need.
          </Card.Text>
          <div className="d-flex justify-content-between align-items-center">
            <Button variant="primary">Xem chi tiết</Button>
            <p className="mb-0">30.000.000 đ</p>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}
