/**
 * Function to send a video message via WhatsApp.
 *
 * @param {Object} args - Arguments for sending the video message.
 * @param {string} args.recipientPhoneNumber - The phone number of the recipient.
 * @param {string} args.videoUrl - The URL of the video to be sent.
 * @param {string} args.videoCaption - The caption for the video.
 * @returns {Promise<Object>} - The result of the video message sending operation.
 */
const executeFunction = async ({ recipientPhoneNumber, videoUrl, videoCaption }) => {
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
      type: "video",
      video: {
        link: videoUrl,
        caption: videoCaption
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
          videoUrl: {
            type: 'string',
            description: 'The URL of the video to be sent.'
          },
          videoCaption: {
            type: 'string',
            description: 'The caption for the video.'
          }
        },
        required: ['recipientPhoneNumber', 'videoUrl']
      }
    }
  }
};

export { apiTool };