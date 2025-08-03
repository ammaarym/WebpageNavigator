// Step 1: Click the "Products" link in navbar
const step1 = document.querySelector('a[href="/products"]');
if (step1) {
  step1.click();
  console.log("Step 1: Clicked Products");

  // Wait for ChatGPT link to appear
  const waitForStep2 = setInterval(() => {
    const step2 = document.querySelector('a[href="/chat"]');
    if (step2) {
      step2.click();
      console.log("Step 2: Clicked ChatGPT");
      clearInterval(waitForStep2);

      // Wait for Try ChatGPT or CTA button to appear
      const waitForStep3 = setInterval(() => {
        const step3 = document.querySelector('a[href*="chat.openai.com"]') || document.querySelector('a[href*="auth"]');
        if (step3) {
          step3.click();
          console.log("Step 3: Clicked Try ChatGPT / Login");
          clearInterval(waitForStep3);

          // Wait for final in-page element (like login/signup button)
          const waitForStep4 = setInterval(() => {
            const step4 = document.querySelector('button, a[href*="signup"], a[href*="login"]');
            if (step4) {
              step4.click();
              console.log("Step 4: Clicked final button");
              clearInterval(waitForStep4);
            }
          }, 800);
        }
      }, 800);
    }
  }, 800);
} else {
  console.log("Products button not found.");
}
