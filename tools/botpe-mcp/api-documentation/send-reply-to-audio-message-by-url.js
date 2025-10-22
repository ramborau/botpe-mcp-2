/**
 * Function to send a reply to an audio message via WhatsApp.
 *
 * @param {Object} args - Arguments for sending the audio message.
 * @param {string} args.recipientPhoneNumber - The phone number of the recipient.
 * @param {string} args.messageId - The message ID of the message you are replying to.
 * @param {string} args.audioLink - The URL of the audio to send.
 * @returns {Promise<Object>} - The result of the message sending operation.
 */
const executeFunction = async ({ recipientPhoneNumber, messageId, audioLink }) => {
  const baseUrl = '<API_URL>'; // will be provided by the user
  const token = process.env.BOTPE_MCP_API_KEY;
  const version = '<Version>'; // will be provided by the user
  const businessPhoneNumberId = '<PHONE_NUMBER_ID>'; // will be provided by the user

  try {
    // Construct the URL for the API request
    const url = `${baseUrl}/${version}/${businessPhoneNumberId}/messages`;

    // Create the request body
    const body = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: recipientPhoneNumber,
      context: {
        message_id: messageId
      },
      type: "audio",
      audio: {
        link: audioLink
      }
    };

    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    // Perform the fetch request
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    });

    // Check if the response was successful
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    // Parse and return the response data
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error sending audio message:', error);
    return {
      error: `An error occurred while sending the audio message: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for sending a reply to an audio message via WhatsApp.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'send_audio_reply',
      description: 'Send a reply to an audio message via WhatsApp.',
      parameters: {
        type: 'object',
        properties: {
          recipientPhoneNumber: {
            type: 'string',
            description: 'The phone number of the recipient.'
          },
          messageId: {
            type: 'string',
            description: 'The message ID of the message you are replying to.'
          },
          audioLink: {
            type: 'string',
            description: 'The URL of the audio to send.'
          }
        },
        required: ['recipientPhoneNumber', 'messageId', 'audioLink']
      }
    }
  }
};

export { apiTool };