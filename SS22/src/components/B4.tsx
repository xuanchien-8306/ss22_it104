import React from 'react'
import Dropdown from 'react-bootstrap/Dropdown';

export default function B4() {
  return (
    <div>
        <Dropdown>
        <Dropdown.Toggle variant="white" id="dropdown-basic">
            Nguyễn Văn Nam
        </Dropdown.Toggle>

        <Dropdown.Menu>
            <Dropdown.Item href="#/action-2">Cài đặt</Dropdown.Item>
            <Dropdown.Item href="#/action-3">Đổi mật khẩu</Dropdown.Item>
            <Dropdown.Item href="#/action-3">Đăng xuất</Dropdown.Item>
        </Dropdown.Menu>
        </Dropdown>
    </div>
  )
}
