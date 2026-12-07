document.addEventListener('DOMContentLoaded', () => {
  const contactBtn = document.getElementById('contactBtn');

  // 연락하기 버튼 클릭 이벤트
  contactBtn.addEventListener('click', () => {
    alert('이메일 주소: example@email.com');
  });
});
