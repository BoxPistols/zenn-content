---
title: "部品：Click-Away Listener・No SSR・Popover・Popper・Portal・Transitions（2/5）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Popper](https://mui.com/material-ui/react-popper/)
- [Portal](https://mui.com/material-ui/react-portal/)
- [Transitions](https://mui.com/material-ui/transitions/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「SpringPopper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#transitions)）

```html-embed
<div class="mui-demo"><div><span role="button" style="display: inline-block; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center; color: rgb(0, 0, 0); background-color: rgb(239, 239, 239); cursor: default; padding: 1px 6px; border-width: 2px; border-style: outset; border-color: rgb(0, 0, 0);">Toggle Popper</span></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<button aria-describedby={id} type="button" onClick={handleClick}>
  Toggle Popper
</button>
<Popper id={id} open={open} anchorEl={anchorEl} transition>
  {({ TransitionProps }) => (
    <Fade {...TransitionProps}>
      <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
        The content of the Popper.
      </Box>
    </Fade>
  )}
</Popper>
```

:::details SpringPopper.tsx（コードの全体、65行）
```tsx:SpringPopper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Popper from '@mui/material/Popper';
import { useSpring, animated } from '@react-spring/web';

interface FadeProps {
  children?: React.ReactElement<unknown>;
  in?: boolean;
  onEnter?: () => void;
  onExited?: () => void;
}

const Fade = React.forwardRef<HTMLDivElement, FadeProps>(function Fade(props, ref) {
  const { in: open, children, onEnter, onExited, ...other } = props;
  const style = useSpring({
    from: { opacity: 0 },
    to: { opacity: open ? 1 : 0 },
    onStart: () => {
      if (open && onEnter) {
        onEnter();
      }
    },
    onRest: () => {
      if (!open && onExited) {
        onExited();
      }
    },
  });

  return (
    <animated.div ref={ref} style={style} {...other}>
      {children}
    </animated.div>
  );
});

export default function SpringPopper() {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? 'spring-popper' : undefined;

  return (
    <div>
      <button aria-describedby={id} type="button" onClick={handleClick}>
        Toggle Popper
      </button>
      <Popper id={id} open={open} anchorEl={anchorEl} transition>
        {({ TransitionProps }) => (
          <Fade {...TransitionProps}>
            <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
              The content of the Popper.
            </Box>
          </Fade>
        )}
      </Popper>
    </div>
  );
}
```
:::

## 位置を決めたポッパー（Positioned popper）

デモ「PositionedPopper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#positioned-popper)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-qxh7fn"><div class="MuiStack-root css-1vp8jwk"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">top-start</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">top</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">top-end</span></div><div class="MuiBox-root css-gg4vpm"><div class="MuiStack-root css-1lxwves"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">left-start</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">left</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">left-end</span></div><div class="MuiStack-root css-qfdd9t"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">right-start</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">right</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">right-end</span></div></div><div class="MuiStack-root css-1vp8jwk"><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">bottom-start</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">bottom</span><span class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-sizeMedium MuiButton-colorPrimary css-1hwjjrv" role="button" style="text-align: center;">bottom-end</span></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);color-scheme:dark}.css-1hwjjrv{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-qxh7fn{width:500px}.css-1vp8jwk{display:flex;flex-direction:row;justify-content:center}.css-1hwjjrv.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1hwjjrv{color-adjust:exact}}.css-1hwjjrv:hover{text-decoration:none}.css-1hwjjrv.Mui-disabled{color:var(--mui-palette-action-disabled)}@media (hover: hover){.css-1hwjjrv:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}.css-gg4vpm{display:flex;justify-content:space-between}.css-1lxwves{display:flex;flex-direction:column;align-items:flex-start}.css-qfdd9t{display:flex;flex-direction:column;align-items:flex-end}</style>
```

:::details PositionedPopper.tsx（コード、66行）
```tsx:PositionedPopper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import type { PopperPlacementType } from '@mui/material/Popper';
import Popper from '@mui/material/Popper';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';

export default function PositionedPopper() {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const [open, setOpen] = React.useState(false);
  const [placement, setPlacement] = React.useState<PopperPlacementType>();

  const handleClick =
    (newPlacement: PopperPlacementType) =>
    (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
      setOpen((prev) => placement !== newPlacement || !prev);
      setPlacement(newPlacement);
    };

  return (
    <Box sx={{ width: 500 }}>
      <Popper
        // Note: The following zIndex style is specifically for documentation purposes and may not be necessary in your application.
        sx={{ zIndex: 1200 }}
        open={open}
        anchorEl={anchorEl}
        placement={placement}
        transition
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={350}>
            <Paper>
              <Typography sx={{ p: 2 }}>The content of the Popper.</Typography>
            </Paper>
          </Fade>
        )}
      </Popper>
      <Stack direction="row" sx={{ justifyContent: 'center' }}>
        <Button onClick={handleClick('top-start')}>top-start</Button>
        <Button onClick={handleClick('top')}>top</Button>
        <Button onClick={handleClick('top-end')}>top-end</Button>
      </Stack>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Stack direction="column" sx={{ alignItems: 'flex-start' }}>
          <Button onClick={handleClick('left-start')}>left-start</Button>
          <Button onClick={handleClick('left')}>left</Button>
          <Button onClick={handleClick('left-end')}>left-end</Button>
        </Stack>
        <Stack direction="column" sx={{ alignItems: 'flex-end' }}>
          <Button onClick={handleClick('right-start')}>right-start</Button>
          <Button onClick={handleClick('right')}>right</Button>
          <Button onClick={handleClick('right-end')}>right-end</Button>
        </Stack>
      </Box>
      <Stack direction="row" sx={{ justifyContent: 'center' }}>
        <Button onClick={handleClick('bottom-start')}>bottom-start</Button>
        <Button onClick={handleClick('bottom')}>bottom</Button>
        <Button onClick={handleClick('bottom-end')}>bottom-end</Button>
      </Stack>
    </Box>
  );
}
```
:::

## スクロールを試す（Scroll playground）

デモ「ScrollPlayground」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#scroll-playground)）

コードは586行あるので載せていません。[ScrollPlayground.jsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/popper/ScrollPlayground.jsx)

## 仮の要素（Virtual element）

`anchorEl` propの値には、仮のDOM要素への参照を渡せます。[`VirtualElement`](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/virtual-elements.md)の形をしたオブジェクトを作る必要があります。

テキストの一部を選ぶと、ポッパーが表示されます。

デモ「VirtualElementPopper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#virtual-element)）

```html-embed
<div class="mui-demo"><div><p class="MuiTypography-root MuiTypography-body1 css-fyswvn">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ipsum purus, bibendum sit amet vulputate eget, porta semper ligula. Donec bibendum vulputate erat, ac fringilla mi finibus nec. Donec ac dolor sed dolor porttitor blandit vel vel purus. Fusce vel malesuada ligula. Nam quis vehicula ante, eu finibus est. Proin ullamcorper fermentum orci, quis finibus massa. Nunc lobortis, massa ut rutrum ultrices, metus metus finibus ex, sit amet facilisis neque enim sed neque. Quisque accumsan metus vel maximus consequat. Suspendisse lacinia tellus a libero volutpat maximus.</p></div></div><style>:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}</style>
```

:::details VirtualElementPopper.tsx（コード、81行）
```tsx:VirtualElementPopper.tsx
import * as React from 'react';
import type { PopperProps } from '@mui/material/Popper';
import Popper from '@mui/material/Popper';
import Typography from '@mui/material/Typography';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';

export default function VirtualElementPopper() {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<PopperProps['anchorEl']>(null);

  const previousAnchorElPosition = React.useRef<DOMRect>(undefined);

  React.useEffect(() => {
    if (anchorEl) {
      if (typeof anchorEl === 'object') {
        previousAnchorElPosition.current = anchorEl.getBoundingClientRect();
      } else {
        previousAnchorElPosition.current = anchorEl().getBoundingClientRect();
      }
    }
  }, [anchorEl]);

  const handleClose = () => {
    setOpen(false);
  };

  const handleMouseUp = () => {
    const selection = window.getSelection();

    // Resets when the selection has a length of 0
    if (!selection || selection.anchorOffset === selection.focusOffset) {
      handleClose();
      return;
    }

    const getBoundingClientRect = () => {
      if (selection.rangeCount === 0 && previousAnchorElPosition.current) {
        setOpen(false);
        return previousAnchorElPosition.current;
      }
      return selection.getRangeAt(0).getBoundingClientRect();
    };

    setOpen(true);

    setAnchorEl({ getBoundingClientRect });
  };

  const id = open ? 'virtual-element-popper' : undefined;

  return (
    <div onMouseLeave={handleClose}>
      <Typography aria-describedby={id} onMouseUp={handleMouseUp}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ipsum purus,
        bibendum sit amet vulputate eget, porta semper ligula. Donec bibendum
        vulputate erat, ac fringilla mi finibus nec. Donec ac dolor sed dolor
        porttitor blandit vel vel purus. Fusce vel malesuada ligula. Nam quis
        vehicula ante, eu finibus est. Proin ullamcorper fermentum orci, quis finibus
        massa. Nunc lobortis, massa ut rutrum ultrices, metus metus finibus ex, sit
        amet facilisis neque enim sed neque. Quisque accumsan metus vel maximus
        consequat. Suspendisse lacinia tellus a libero volutpat maximus.
      </Typography>
      <Popper
        id={id}
        open={open}
        anchorEl={anchorEl}
        transition
        placement="bottom-start"
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={350}>
            <Paper>
              <Typography sx={{ p: 2 }}>The content of the Popper.</Typography>
            </Paper>
          </Fade>
        )}
      </Popper>
    </div>
  );
}
```
:::

## 補助のプロジェクト（Supplementary projects）

より高度な使い方では、次のものを利用できるかもしれません。

### material-ui-popup-state

![stars](https://img.shields.io/github/stars/jcoreio/material-ui-popup-state?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/material-ui-popup-state.svg)

[`material-ui-popup-state`](https://github.com/jcoreio/material-ui-popup-state)のパッケージは、ほとんどの場合にポッパーの状態の管理を引き受けてくれます。

デモ「PopperPopupState」（[公式サイトで動きを見る](https://mui.com/material-ui/react-popper/#material-ui-popup-state)）

```html-embed
<div class="mui-demo"><div><span class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-sizeMedium MuiButton-colorPrimary css-1pu77pb" role="button" style="text-align: center;">Toggle Popper</span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-disabled:rgba(0, 0, 0, 0.26);--mui-palette-action-disabledBackground:rgba(0, 0, 0, 0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0, 0, 0, 0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-disabled:rgba(255, 255, 255, 0.3);--mui-palette-action-disabledBackground:rgba(255, 255, 255, 0.12);color-scheme:dark}.css-1pu77pb{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;outline:0px;margin:0px;cursor:pointer;user-select:none;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);transition:background-color 250ms cubic-bezier(0.4,0,0.2,1),box-shadow 250ms cubic-bezier(0.4,0,0.2,1),border-color 250ms cubic-bezier(0.4,0,0.2,1),color 250ms cubic-bezier(0.4,0,0.2,1);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1pu77pb.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1pu77pb{color-adjust:exact}}.css-1pu77pb:hover{text-decoration:none}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled)}.css-1pu77pb:hover{box-shadow:var(--mui-shadows-4)}@media (hover: none){.css-1pu77pb:hover{box-shadow:var(--mui-shadows-2)}}.css-1pu77pb:active{box-shadow:var(--mui-shadows-8)}.css-1pu77pb.Mui-focusVisible{box-shadow:var(--mui-shadows-6)}.css-1pu77pb.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}@media (hover: hover){.css-1pu77pb:hover{--variant-containedBg:var(--mui-palette-primary-dark);--variant-textBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)));--variant-outlinedBorder:var(--mui-palette-primary-main);--variant-outlinedBg:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}}</style>
```

```tsx:PopperPopupState.tsx
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Popper from '@mui/material/Popper';
import PopupState, { bindToggle, bindPopper } from 'material-ui-popup-state';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';

export default function PopperPopupState() {
  return (
    <PopupState variant="popper" popupId="demo-popup-popper">
      {(popupState) => (
        <div>
          <Button variant="contained" {...bindToggle(popupState)}>
            Toggle Popper
          </Button>
          <Popper {...bindPopper(popupState)} transition>
            {({ TransitionProps }) => (
              <Fade {...TransitionProps} timeout={350}>
                <Paper>
                  <Typography sx={{ p: 2 }}>The content of the Popper.</Typography>
                </Paper>
              </Fade>
            )}
          </Popper>
        </div>
      )}
    </PopupState>
  );
}
```

# ポータル（Portal）

Portalコンポーネントを使うと、子をPortal自身のDOMの階層の外にあるDOMノードへレンダーできます。

:::message
【この本の注釈】このページの要点
- Portalは、Reactの`createPortal()`をコンポーネントの形で使えるようにした補助のコンポーネントで、ModalとPopperが内部で使っています
- 子をマウントする先のDOMノードは、`container` propで渡します
- サーバーではDOMのAPIが無いため、`container`にはコールバックを渡します
- Portalの子はサーバーではレンダーされず、クライアントでのハイドレーションが必要です
:::

## はじめに（Introduction）

Portalは、[Reactの`createPortal()` API](https://react.dev/reference/react-dom/createPortal)を元に作った補助のコンポーネントです。`createPortal()`の機能を、扱いやすいコンポーネントの形で使えるようにします。[Modal](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-dialogs-3#%E3%83%A2%E3%83%BC%E3%83%80%E3%83%AB%EF%BC%88modal%EF%BC%89)と[Popper](https://zenn.dev/ait/books/mui-complete-manual-3/viewer/ref-utils#%E3%83%9D%E3%83%83%E3%83%91%E3%83%BC%EF%BC%88popper%EF%BC%89)のコンポーネントが内部で使っています。

:::message
[Reactのドキュメント](https://react.dev/reference/react-dom/createPortal)によると、ポータルは「子要素を入れ物から見た目の上で『はみ出させる』必要があるとき」に役立ちます。たとえば、モーダルやツールチップのように、ドキュメントの通常の流れの外に置く必要があるものです。
:::

通常、コンポーネントの子は、そのコンポーネントのDOMの木の中にレンダーされます。ただし、子をDOMの別の場所にマウントする必要があることもあります。Portalコンポーネントは`container` propを受け取り、子をマウントする先のDOMノードへの`ref`を渡します。

次のデモは、Portalの中に入れた`<span>`を、PortalのDOMの階層の外にあるノードへ足す様子を示します。「Mount children」を押して、動きを確かめてください。

デモ「SimplePortal」（[公式サイトで動きを見る](https://mui.com/material-ui/react-portal/#introduction)）

```html-embed
<div class="mui-demo"><div><span role="button" style="display: inline-block; font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center; color: rgb(0, 0, 0); background-color: rgb(239, 239, 239); cursor: default; padding: 1px 6px; border-width: 2px; border-style: outset; border-color: rgb(0, 0, 0);">Mount children</span><div class="MuiBox-root css-1t4pt9x">It looks like I will render here.</div><div class="MuiBox-root css-1t4pt9x"></div></div></div><style>:root{--mui-spacing:8px}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-1t4pt9x{padding:var(--mui-spacing);margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing);border:1px solid}</style>
```

```tsx
<button type="button" onClick={handleClick}>
  {show ? 'Unmount children' : 'Mount children'}
</button>
<Box sx={{ p: 1, my: 1, border: '1px solid' }}>
  It looks like I will render here.
  {show ? (
    <Portal container={() => container.current!}>
      <span>But I actually render here!</span>
    </Portal>
  ) : null}
</Box>
<Box sx={{ p: 1, my: 1, border: '1px solid' }} ref={container} />
```

:::details SimplePortal.tsx（コードの全体、29行）
```tsx:SimplePortal.tsx
import * as React from 'react';
import Portal from '@mui/material/Portal';
import { Box } from '@mui/system';

export default function SimplePortal() {
  const [show, setShow] = React.useState(false);
  const container = React.useRef(null);

  const handleClick = () => {
    setShow(!show);
  };

  return (
    <div>
      <button type="button" onClick={handleClick}>
        {show ? 'Unmount children' : 'Mount children'}
      </button>
      <Box sx={{ p: 1, my: 1, border: '1px solid' }}>
        It looks like I will render here.
        {show ? (
          <Portal container={() => container.current!}>
            <span>But I actually render here!</span>
          </Portal>
        ) : null}
      </Box>
      <Box sx={{ p: 1, my: 1, border: '1px solid' }} ref={container} />
    </div>
  );
}
```
:::

## 基本（Basics）

### インポート（Import）

```jsx
import Portal from '@mui/material/Portal';
```

## カスタマイズ（Customization）

### サーバー側のポータル（Server-side Portals）

サーバーではDOMのAPIを使えないため、`container` propにコールバックを使う必要があります。このコールバックは、Reactのレイアウトのエフェクトの中で呼ばれます。

```jsx
<Portal container={() => document.getElementById('filter-panel')!}>
  <Child />
</Portal>
```

:::message alert
Portalコンポーネントでは、子要素をサーバーでレンダーできません。クライアント側でのハイドレーションが必要です。これは、Reactがサーバーでの[`createPortal()` API](https://react.dev/reference/react-dom/createPortal)に対応していないためです。詳しくは[このGitHubのissue](https://github.com/react/react/issues/13097)を見てください。
:::

# トランジション（Transitions）

トランジションは、UIの表現を豊かにし、使いやすくするのに役立ちます。

Material UIは、アプリケーションに基本的な[動き](https://m2.material.io/design/motion/)を取り入れるためのトランジションを用意しています。

:::message
【この本の注釈】このページの要点
- トランジションのコンポーネントは`Collapse`・`Fade`・`Grow`・`Slide`・`Zoom`の5つで、`in`で表示と非表示を切り替えます
- 子は1つの要素にし、`style`とrefを中のDOM要素に渡す必要があります
- テーマの`motion.reducedMotion`を`'system'`にすると、動きを減らす設定に対応します
- 既定では`in={false}`でも内容はマウントされたままです。外したいときは`unmountOnExit`を使います
:::

## Collapse

子の要素の始まりの端から広がります。横方向に折りたたみたいときは、`orientation` propを使います。`collapsedSize` propで、広がっていないときの最小の幅や高さを決められます。

デモ「SimpleCollapse」（[公式サイトで動きを見る](https://mui.com/material-ui/transitions/#collapse)）

```html-embed
<div class="mui-demo"><div class="MuiBox-root css-vycneo"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd css-ovwibz"><span class="MuiSwitch-root MuiSwitch-sizeMedium css-bnbzk8"><span class="MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-1kb1mni"><input role="switch" class="PrivateSwitchBase-input MuiSwitch-input css-j8yymo" type="checkbox" style=""><span class="MuiSwitch-thumb css-b1wdjg"></span></span><span class="MuiSwitch-track css-14z9c25"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-fyswvn">Show</span></label><div class="MuiBox-root css-1kp8ztg"><div><div class="MuiCollapse-root MuiCollapse-vertical MuiCollapse-hidden css-abqyn" style="min-height: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation4 css-1i8yol4" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><svg width="100" height="100"><polygon class="MuiBox-root css-u530r5" points="0,100 50,00, 100,100"></polygon></svg></div></div></div></div><div class="MuiCollapse-root MuiCollapse-vertical css-30ign1" style="min-height: 40px;"><div class="MuiCollapse-wrapper MuiCollapse-vertical css-15830to"><div class="MuiCollapse-wrapperInner MuiCollapse-vertical css-9vd5ud"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation4 css-1i8yol4" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><svg width="100" height="100"><polygon class="MuiBox-root css-u530r5" points="0,100 50,00, 100,100"></polygon></svg></div></div></div></div></div><div><div class="MuiBox-root css-11ze7cv"><div class="MuiCollapse-root MuiCollapse-horizontal MuiCollapse-hidden css-1y6p2b7" style="min-width: 0px;"><div class="MuiCollapse-wrapper MuiCollapse-horizontal css-x6qbe8"><div class="MuiCollapse-wrapperInner MuiCollapse-horizontal css-10uzxfh"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation4 css-1i8yol4" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><svg width="100" height="100"><polygon class="MuiBox-root css-u530r5" points="0,100 50,00, 100,100"></polygon></svg></div></div></div></div></div><div class="MuiBox-root css-11ze7cv"><div class="MuiCollapse-root MuiCollapse-horizontal css-13i10bg" style="min-width: 40px;"><div class="MuiCollapse-wrapper MuiCollapse-horizontal css-x6qbe8"><div class="MuiCollapse-wrapperInner MuiCollapse-horizontal css-10uzxfh"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation4 css-1i8yol4" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><svg width="100" height="100"><polygon class="MuiBox-root css-u530r5" points="0,100 50,00, 100,100"></polygon></svg></div></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)}:root, [data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0, 0, 0, 0.87);--mui-palette-text-disabled:rgba(0, 0, 0, 0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-hoverOpacity:0.04;--mui-palette-action-activeChannel:0 0 0;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white, #fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100, #f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167, 202, 237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255, 255, 255, 0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-hoverOpacity:0.08;--mui-palette-action-activeChannel:255 255 255;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300, #e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600, #757575);--mui-palette-Switch-primaryDisabledColor:rgb(64, 90, 112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092), rgba(255 255 255 / 0.092));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}@media print{body{background-color:var(--mui-palette-common-white)}}body::backdrop{background-color:var(--mui-palette-background-default)}.css-vycneo{height:300px}.css-ovwibz{display:inline-flex;align-items:center;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent;margin-left:-11px;margin-right:16px}.css-ovwibz.Mui-disabled{cursor:default}.css-ovwibz .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.css-bnbzk8{display:inline-flex;width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}@media print{.css-bnbzk8{color-adjust:exact}}.css-1kb1mni{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;-webkit-tap-highlight-color:transparent;background-color:transparent;outline:0;border:0;margin:0;border-radius:0;padding:0;cursor:pointer;user-select:none;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor);transition:left 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-1kb1mni.Mui-disabled{pointer-events:none;cursor:default}@media print{.css-1kb1mni{color-adjust:exact}}.css-1kb1mni.Mui-checked{transform:translateX(20px)}.css-1kb1mni.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{opacity:0.5}.css-1kb1mni.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.css-1kb1mni .MuiSwitch-input{left:-100%;width:300%}.css-1kb1mni:hover{background-color:rgba(var(--mui-palette-action-activeChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni:hover{background-color:transparent}}.css-1kb1mni.Mui-checked{color:var(--mui-palette-primary-main)}.css-1kb1mni.Mui-checked:hover{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-hoverOpacity)))}@media (hover: none){.css-1kb1mni.Mui-checked:hover{background-color:transparent}}.css-1kb1mni.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.css-1kb1mni.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}.css-j8yymo{cursor:inherit;position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.css-b1wdjg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.css-14z9c25{height:100%;width:100%;border-radius:7px;z-index:-1;transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}@media (forced-colors: active){.css-14z9c25{box-sizing:border-box;border:1px solid ButtonBorder}}.css-fyswvn{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.css-1kp8ztg>:not(style){display:flex;justify-content:space-around;height:120px;width:250px}.css-abqyn{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;visibility:hidden}.css-15830to{display:flex;width:100%}.css-9vd5ud{width:100%}.css-1i8yol4{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);transition:box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);margin:var(--mui-spacing);width:100px;height:100px}.css-u530r5{fill:#fff;stroke:rgba(0, 0, 0, 0.12);stroke-width:1}.css-30ign1{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}.css-11ze7cv{width:50%}.css-1y6p2b7{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:auto;width:0;transition:width 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;visibility:hidden}.css-x6qbe8{display:flex;width:100%;width:auto;height:100%}.css-10uzxfh{width:100%;width:auto;height:100%}.css-13i10bg{height:0;overflow:hidden;transition:height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;height:auto;width:0;transition:width 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms}</style>
```

:::details SimpleCollapse.tsx（コード、68行）
```tsx:SimpleCollapse.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import Collapse from '@mui/material/Collapse';
import FormControlLabel from '@mui/material/FormControlLabel';

const icon = (
  <Paper sx={{ m: 1, width: 100, height: 100 }} elevation={4}>
    <svg width="100" height="100">
      <Box
        component="polygon"
        points="0,100 50,00, 100,100"
        sx={(theme) => ({
          fill: theme.palette.common.white,
          stroke: theme.palette.divider,
          strokeWidth: 1,
        })}
      />
    </svg>
  </Paper>
);

export default function SimpleCollapse() {
  const [checked, setChecked] = React.useState(false);

  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box sx={{ height: 300 }}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={handleChange} />}
        label="Show"
      />
      <Box
        sx={{
          '& > :not(style)': {
            display: 'flex',
            justifyContent: 'space-around',
            height: 120,
            width: 250,
          },
        }}
      >
        <div>
          <Collapse in={checked}>{icon}</Collapse>
          <Collapse in={checked} collapsedSize={40}>
            {icon}
          </Collapse>
        </div>
        <div>
          <Box sx={{ width: '50%' }}>
            <Collapse orientation="horizontal" in={checked}>
              {icon}
            </Collapse>
          </Box>
          <Box sx={{ width: '50%' }}>
            <Collapse orientation="horizontal" in={checked} collapsedSize={40}>
              {icon}
            </Collapse>
          </Box>
        </div>
      </Box>
    </Box>
  );
}
```
:::
