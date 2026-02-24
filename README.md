I first enabled logging in the Next.js config file so that I could see how fetch caching works. Then I created two fetch requests — one using force-cache and one using no-store — to understand memoization. When I checked the terminal, I could see that force-cache stored the data and no-store fetched data again every time.

After that, I implemented cache revalidation. I fetched data using a tag and created a server action using revalidateTag(). Then I added a button on the UI which clears the cache and fetches fresh data whenever clicked.

Next, I created a popup component and imported it dynamically using Next.js dynamic import. I used a button and useState to open the popup only when the button is clicked. This helped in reducing the initial bundle size.

Then I used a dummy image API (like picsum) to fetch images and displayed them using the Next.js Image component for optimization and better performance.

I also changed the font of the project using next/font by importing a Google font and applying it in the layout file so that it works globally on all pages.

Finally, I installed the bundle analyzer, configured it in next.config.js, and ran the build command to analyze the project bundle size. This helped me understand which files and dependencies were increasing the bundle size and how Next.js optimizes them.# feb24
