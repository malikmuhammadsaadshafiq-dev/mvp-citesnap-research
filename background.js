chrome.runtime.onInstalled.addListener(() => {
  console.log('CiteSnap Research Extension installed');
  
  chrome.contextMenus.create({
    id: 'captureCitation',
    title: 'Capture Citation',
    contexts: ['page', 'selection']
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'captureCitation') {
    chrome.storage.local.set({
      pendingCitation: {
        url: tab.url,
        title: tab.title,
        selectedText: info.selectionText || '',
        timestamp: Date.now()
      }
    });
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    console.log('Page loaded:', tab.url);
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getTabInfo') {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      sendResponse({
        url: tabs[0]?.url,
        title: tabs[0]?.title
      });
    });
    return true;
  }
});