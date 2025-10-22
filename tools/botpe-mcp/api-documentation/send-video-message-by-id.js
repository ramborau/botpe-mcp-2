/**
 * Function to send a video message via WhatsApp.
 *
 * @param {Object} args - Arguments for sending the video message.
 * @param {string} args.recipientPhoneNumber - The phone number of the recipient.
 * @param {string} args.videoCaption - The caption for the video message.
 * @param {string} args.videoObjectId - The ID of the video object to send.
 * @returns {Promise<Object>} - The response from the WhatsApp API.
 */
const executeFunction = async ({ recipientPhoneNumber, videoCaption, videoObjectId }) => {
  const baseUrl = '<API_URL>'; // will be provided by the user
  const token = process.env.BOTPE_MCP_API_KEY;
  const version = '<Version>'; // will be provided by the user
  const businessPhoneNumberId = '<PHONE_NUMBER_ID>'; // will be provided by the user

  try {
    const url = `${baseUrl}/${version}/${businessPhoneNumberId}/messages`;

    const body = JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: recipientPhoneNumber,
      type: "video",
      video: {
        caption: videoCaption,
        id: videoObjectId
      }
    });

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };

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
    console.error('Error sending video message:', error);
    return {
      error: `An error occurred while sending the video message: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for sending video messages via WhatsApp.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'send_video_message',
      description: 'Send a video message via WhatsApp.',
      parameters: {
        type: 'object',
        properties: {
          recipientPhoneNumber: {
            type: 'string',
            description: 'The phone number of the recipient.'
          },
          videoCaption: {
            type: 'string',
            description: 'The caption for the video message.'
          },
          videoObjectId: {
            type: 'string',
            description: 'The ID of the video object to send.'
          }
        },
        required: ['recipientPhoneNumber', 'videoObjectId']
      }
    }
  }
};

export { apiTool };