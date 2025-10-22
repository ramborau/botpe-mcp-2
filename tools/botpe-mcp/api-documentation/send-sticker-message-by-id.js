/**
 * Function to send a sticker message via WhatsApp.
 *
 * @param {Object} args - Arguments for sending the sticker message.
 * @param {string} args.recipientPhoneNumber - The phone number of the recipient.
 * @param {string} args.mediaObjectId - The ID of the sticker object to send.
 * @returns {Promise<Object>} - The result of the sticker message sending operation.
 */
const executeFunction = async ({ recipientPhoneNumber, mediaObjectId }) => {
  const baseUrl = '<API_URL>'; // will be provided by the user
  const token = process.env.BOTPE_MCP_API_KEY;
  const version = '<Version>'; // will be provided by the user
  const businessPhoneNumberId = '<PHONE_NUMBER_ID>'; // will be provided by the user

  try {
    const url = `${baseUrl}/${version}/${businessPhoneNumberId}/messages`;
    
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    const body = JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: recipientPhoneNumber,
      type: "sticker",
      sticker: {
        id: mediaObjectId
      }
    });

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error sending sticker message:', error);
    return {
      error: `An error occurred while sending the sticker message: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for sending a sticker message via WhatsApp.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'send_sticker_message',
      description: 'Send a sticker message via WhatsApp.',
      parameters: {
        type: 'object',
        properties: {
          recipientPhoneNumber: {
            type: 'string',
            description: 'The phone number of the recipient.'
          },
          mediaObjectId: {
            type: 'string',
            description: 'The ID of the sticker object to send.'
          }
        },
        required: ['recipientPhoneNumber', 'mediaObjectId']
      }
    }
  }
};

export { apiTool };