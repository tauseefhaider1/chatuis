  const chatBody = document.getElementById('chat-body');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');

sendBtn.addEventListener('click', () => {
    let value = chatInput.value;
    if (value !== '') {
        // User message
        const div = document.createElement('div');
        div.className = 'chat-message user';
        div.textContent = value;
        chatBody.append(div);

        chatInput.value = '';
        chatBody.scrollTop = chatBody.scrollHeight;

        // Bot reply after 2 seconds
        setTimeout(() => {
            const botDiv = document.createElement('div');
            botDiv.className = 'chat-message bot';
            botDiv.textContent = 'You said: ' + value;
            chatBody.append(botDiv);
            chatBody.scrollTop = chatBody.scrollHeight; // scroll to bottom
        }, 2000);
    }      
});
