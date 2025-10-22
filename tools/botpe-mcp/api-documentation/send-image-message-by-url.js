/**
 * Function to send an image message via WhatsApp.
 *
 * @param {Object} args - Arguments for sending the image message.
 * @param {string} args.recipientPhoneNumber - The phone number of the recipient.
 * @param {string} args.imageUrl - The URL of the image to be sent.
 * @returns {Promise<Object>} - The response from the API after sending the message.
 */
const executeFunction = async ({ recipientPhoneNumber, imageUrl }) => {
  const baseUrl = '<API_URL>'; // will be provided by the user
  const version = '<Version>'; // will be provided by the user
  const businessPhoneNumberId = '<PHONE_NUMBER_ID>'; // will be provided by the user
  const token = process.env.BOTPE_MCP_API_KEY;

  try {
    const url = `${baseUrl}/${version}/${businessPhoneNumberId}/messages`;
    
    const body = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: recipientPhoneNumber,
      type: "image",
      image: {
        link: imageUrl
      }
    };

    const headers = {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error sending image message:', error);
    return {
      error: `An error occurred while sending the image message: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for sending an image message via WhatsApp.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'send_image_message',
      description: 'Send an image message via WhatsApp.',
      parameters: {
        type: 'object',
        properties: {
          recipientPhoneNumber: {
            type: 'string',
            description: 'The phone number of the recipient.'
          },
          imageUrl: {
            type: 'string',
            description: 'The URL of the image to be sent.'
          }
        },
        required: ['recipientPhoneNumber', 'imageUrl']
      }
    }
  }
};

export { apiTool };