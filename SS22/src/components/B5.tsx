import React from 'react'
import { Alert } from 'react-bootstrap'
import CloseButton from 'react-bootstrap/CloseButton';

export default function B5() {
  return (
    <div>
      <Alert variant="success" className="d-flex justify-content-between align-items-center mb-0 mt-2">
        Thêm tài khoản thành công <CloseButton />
      </Alert>    

      <Alert variant="danger" className="d-flex justify-content-between align-items-center mb-0 mt-2">
        Thêm mới tài khoản thất bại <CloseButton />
      </Alert>    

      <Alert variant="warning" className="d-flex justify-content-between align-items-center mb-0 mt-2">
        Tên không được để trống <CloseButton />
      </Alert>    
    </div>  
  )
}
