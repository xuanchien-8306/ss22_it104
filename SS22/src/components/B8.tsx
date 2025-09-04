import React from 'react'
import { Button, Form } from 'react-bootstrap'

export default function B8() {
  return (
    <div className='d-flex flex-column justify-content-between align-items-center'>
        <h1>Đăng ký tài khoản</h1>
        <Form>
            <div className='flex gap-[30px]'>
                <Form.Group className="mb-3 flex-1" controlId="formBasicEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="Nhập email" />
                </Form.Group>
                <Form.Group className="mb-3 flex-1" controlId="formBasicEmail">
                    <Form.Label>Mật khẩu</Form.Label>
                    <Form.Control type="password" placeholder="Nhập Mật khẩu" />
                </Form.Group>
             </div>
            <Form.Group className="mb-3">
                <Form.Label>Họ và tên</Form.Label>
                <Form.Control placeholder="Ví dụ: Nguyễn Văn A" />
            </Form.Group>
            <Form.Group className="mb-3">
                <Form.Label>Địa chỉ</Form.Label>
                <Form.Control placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
            </Form.Group>

            <div className='d-flex gap-[20px]'>
                <Form.Group className="mb-3">
                    <Form.Label>Thành phố</Form.Label>
                    <Form.Select >
                        <option>Hà Nội</option>
                        <option>HCM</option>
                        <option>Hải Phòng</option>
                        <option>Đà Nẵng</option>
                    </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Quận</Form.Label>
                    <Form.Select>
                        <option>Thanh Xuân</option> 
                        <option>Quận 1</option>
                    </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Mã bưu điện</Form.Label>
                    <Form.Control/>
                </Form.Group>
            </div>
            <div className='text-center'>
                <Button variant="primary" className='w-[350px] '>Submit</Button>
            </div>
        </Form>
    </div>
  ) 
}
