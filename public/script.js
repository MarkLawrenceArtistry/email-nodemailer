document.getElementById('emailForm').addEventListener('submit', async (event) => {
    event.preventDefault();

    const statusMessage = document.getElementById('statusMessage');
    statusMessage.textContent = 'Sending...';

    const recipient = document.getElementById('recipient').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    try {
        const response = await fetch('/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ recipient, subject, message })
        });

        if (response.ok) {
            statusMessage.textContent = 'Email sent successfully!';
            statusMessage.style.color = 'green';
            document.getElementById('emailForm').reset();
        } else {
            const errorText = await response.text();
            throw new Error(errorText || 'Failed to send email.');
        }
    } catch (error) {
        console.error('Error:', error);
        statusMessage.textContent = 'Failed to send email: ' + error.message;
        statusMessage.style.color = 'red';
    }
});
