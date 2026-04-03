const modal = document.getElementById('modal');
const joinForm = document.getElementById('joinCommunityForm');
const modalBody = document.getElementById('modal-body');

const joinBtn = document.getElementById('join-Btn');
const modalCloseBtn = document.getElementById('modal-closeBtn');


joinBtn.addEventListener('click', ()=>{
    modal.style.display = 'block';
})

modalCloseBtn.addEventListener('click', ()=>{
    modal.style.display = 'none'
})


joinForm.addEventListener('submit', (event)=>{
    event.preventDefault();

    const joinFormData = new FormData(joinForm);
    const fullName = joinFormData.get('Fullname')
    const email = joinFormData.get('email')

    modalBody.innerHTML = `
        <h3 class="modal-h3">Almost whole...</h3>

        <dotlottie-wc
        src="https://lottie.host/d24ed784-e8d8-4efc-9e7d-340a72c70315/tozafuuHcz.lottie"
        style="width: 200px;height: 150px; margin: 0 auto 10px"
        autoplay
        loop></dotlottie-wc>

        <p class="modal-paragraph" id="modal-paragraph"  >Hi <span class="modal-text-highlight"{>${fullName}</span>, check your mail to confirm and reveal your next steps in <span style="font-weight: 700;">Mosaic</span></p>
        
        <button class="modal-Btn" id="resend-btn">Resend Link</button>`;

        const resendBtn = document.getElementById('resend-btn');
        resendBtn.addEventListener('click', ()=>{
        document.getElementById('modal-paragraph').innerHTML = `A new verification link has been sent to your email address <span class="modal-text-highlight">${email}</span>`});
        
        setTimeout(() => {
            document.getElementById('modal-paragraph').innerText = 'Please check your email to use the new verification link that has been sent.'
            resendBtn.disabled = true;
        },8000);

        
})

