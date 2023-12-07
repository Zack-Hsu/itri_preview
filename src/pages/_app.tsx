//import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import nextI18nConfig from "../../next-i18next.config";
import { appWithTranslation } from 'next-i18next';
import "../../src/styles/globals.css"
import "../../src/styles/spacing.css"
import "../../src/styles/dropdown-menu.css"
import "../../src/styles/color.css"
import "../../src/styles/other.css"
import "../../src/styles/sizing.css"
import "../../src/styles/marquee.css"
import "../../src/styles/u-animation.css"
import { Provider } from 'react-redux';
import store from '../../store';
import { useEffect } from 'react';
function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    const gesturestart = (e: any) => {
      e.preventDefault();
    }
    const touchMove = (e: any) => {
      if (e.target.className.includes("pinchable") == false) {
        e.preventDefault();
      }
    }
    document.addEventListener('gesturestart', gesturestart);
    document.addEventListener('touchmove', touchMove);

    return () => {
      document.removeEventListener("gesturestart", gesturestart)
      document.removeEventListener("touchmove", touchMove)
    }
  }, [])
  return (
    <Provider store={store}>
      <Component {...pageProps} />
    </Provider>
  )
}


export default appWithTranslation(App, nextI18nConfig);