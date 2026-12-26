const pendingRequestMessage = 'A wallet connection request is already pending. Open your wallet extension or app and approve or reject the request, then try again.';

let connectionPending = false;

export async function connectWalletOnce(connect) {
  if (connectionPending) {
    throw new Error(pendingRequestMessage);
  }

  connectionPending = true;
  try {
    return await connect();
  } finally {
    connectionPending = false;
  }
}

export function getWalletConnectionError(error) {
  const seen = new Set();
  let cause = error;
  while (cause && typeof cause === 'object' && !seen.has(cause)) {
    seen.add(cause);
    if (
      Number(cause.code) === -32002 ||
      /(?:already pending|request of type .* pending)/i.test(cause.message || '')
    ) {
      return pendingRequestMessage;
    }
    cause = cause.cause;
  }

  const message = error?.message || 'Failed to connect wallet';
  if (/provider not found|connector not found/i.test(message)) {
    return 'No wallet provider detected in this browser. Open the site in MetaMask/Coinbase Wallet browser, or install the extension and refresh.';
  }
  return message;
}
