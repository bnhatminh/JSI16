function register(){
    const name = document.getElementById('name').value;
    const passwordd = document.getElementById('passwordd').value;
    const mess = document.getElementById('message');

    mess.innerHTML = "Đang đăng ký...";

    fetch('/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username:name, password:passwordd })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            mess.innerHTML = "Đăng ký thành công!";
        } else {
            mess.innerHTML = "Đăng ký thất bại vui lòng thử lại.";
        }
    })
}