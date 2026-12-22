
import * as React from "react"
import { ComponentProps } from "react"
import { StyleSheet } from "react-native"
import { cssInterop } from "nativewind"
import Svg, { Path } from "react-native-svg"
import { MaterialIcons } from "@expo/vector-icons"

type IconProps = ComponentProps<typeof Svg> & {
  color?: string
}

// ================= COMMON COLOR =================

function getIconColor(props: IconProps) {
  const resolvedStyle = StyleSheet.flatten(props.style) as
    | { color?: string }
    | undefined

  return props.color ?? resolvedStyle?.color ?? "currentColor"
}

// ================= BREAKFAST ICON =================

function BreakfastIcon2Base(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Path
        d="M1.893 12.57c.254-.145.539-.195.815-.195h18.584c.276 0 .56.05.815.195.268.152.452.381.551.644.18.474.062.981-.065 1.33-.14.382-.357.758-.588 1.065-.215.285-.51.603-.839.768l-2.36 1.181a6.094 6.094 0 00-.285.15l-.006.005c-.274.242-.451.56-.703 1.014l-.127.228c-.295.525-.7 1.188-1.46 1.595-.34.181-.69.257-1.064.292-.352.033-.775.033-1.27.033H10.11c-.496 0-.918 0-1.27-.033-.376-.035-.725-.11-1.064-.293-.76-.407-1.166-1.07-1.46-1.594l-.128-.228c-.251-.453-.428-.772-.702-1.014l-.007-.004a6.076 6.076 0 00-.285-.15l-2.36-1.182c-.33-.165-.624-.483-.839-.768a4.257 4.257 0 01-.588-1.065c-.127-.349-.245-.856-.065-1.33.1-.263.283-.492.55-.644z"
        fill={resolvedColor}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9 8.125a5 5 0 00-5 5 1 1 0 11-2 0 7 7 0 0114 0 1 1 0 11-2 0 5 5 0 00-5-5z"
        fill={resolvedColor}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.03 9.125c-.738 0-1.427.202-2.018.555a1 1 0 11-1.024-1.718 5.923 5.923 0 013.042-.837c3.303 0 5.97 2.692 5.97 6a1 1 0 01-2 0c0-2.215-1.783-4-3.97-4zM9 11.125c-.456 0-1 .445-1 1.222a1 1 0 11-2 0c0-1.678 1.247-3.222 3-3.222s3 1.544 3 3.222v1.778a1 1 0 11-2 0v-1.778c0-.777-.544-1.222-1-1.222z"
        fill={resolvedColor}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.032 5.184c-1.444-.302-2.772.552-3.06 1.733a1 1 0 11-1.944-.475c.574-2.35 3.04-3.712 5.413-3.216 2.393.5 4.024 2.754 3.442 5.135a1 1 0 11-1.942-.474c.28-1.15-.484-2.405-1.909-2.703z"
        fill={resolvedColor}
      />
    </Svg>
  )
}

export const BreakfastIcon2 = cssInterop(BreakfastIcon2Base, {
  className: "style",
})

// ================= LUNCH ICON =================

function LunchIcon2Base(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.5 12.25a2.25 2.25 0 00-.086 4.498l.29 1.162a3.75 3.75 0 003.638 2.84h9.316a3.75 3.75 0 003.638-2.84l.29-1.162a2.25 2.25 0 00-.086-4.498h-1.894a2.75 2.75 0 00-1.526.462l-1.941 1.294a.25.25 0 01-.278 0l-1.941-1.294a2.75 2.75 0 00-1.526-.462H3.5zm8.588 1.71l1.941 1.294L3.5 15.25a.75.75 0 010-1.5h7.894c.247 0 .489.073.694.21zm9.162.54a.75.75 0 01-.75.75h-2l-2.53.004 1.942-1.294a1.25 1.25 0 01.694-.21H20.5a.75.75 0 01.75.75zM14.854 3.25c2.849 0 5.237 1.92 6.105 4.543.112.339.25.754.282 1.083.04.42-.052.814-.343 1.183-.31.393-.717.559-1.136.63-.365.06-.81.061-1.287.061H5.525c-.476 0-.923 0-1.287-.062-.42-.07-.825-.236-1.136-.63a1.58 1.58 0 01-.342-1.182c.032-.33.169-.744.28-1.083C3.91 5.17 6.299 3.25 9.147 3.25h5.708zM11.03 5.97a.75.75 0 00-1.06 0l-1 1a.75.75 0 001.06 1.06l1-1a.75.75 0 000-1.06zM15 6a1 1 0 000 2h.009a1 1 0 100-2h-.01z"
        fill={resolvedColor}
      />
    </Svg>
  )
}

export const LunchIcon2 = cssInterop(LunchIcon2Base, {
  className: "style",
})

// ================= DINNER ICON =================

function Dinner2IconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20.75 13.167v.03c0 1.532 0 2.744-.108 3.706-.111.984-.343 1.798-.873 2.489-.253.329-.548.624-.877.877-.691.53-1.505.762-2.489.873-.962.108-2.174.108-3.706.108H11.303c-1.532 0-2.744 0-3.706-.108-.984-.111-1.798-.343-2.489-.873a4.752 4.752 0 01-.877-.877c-.53-.691-.762-1.505-.873-2.489-.108-.962-.108-2.174-.108-3.706v-.063c0-.75 0-1.376.057-1.878.059-.525.188-1.008.511-1.43.147-.19.318-.361.508-.508.422-.323.905-.452 1.43-.511.503-.057 1.128-.057 1.878-.057h8.732c.75 0 1.375 0 1.878.057.525.059 1.008.188 1.43.511.19.147.361.318.508.508.323.422.452.905.511 1.43.057.502.057 1.128.057 1.878v.033z"
        fill={resolvedColor}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.75 10.5a1 1 0 110 2h-2a1 1 0 110-2h2zM4.25 10.5a1 1 0 110 2h-2a1 1 0 110-2h2zM15.73 5.354l.008.146H20a1 1 0 110 2H4a1 1 0 110-2h4.262a6.51 6.51 0 01.009-.146c.021-.317.068-.616.188-.907A2.75 2.75 0 019.947 2.96c.29-.12.59-.167.908-.188.3-.021.667-.021 1.104-.021h.081c.438 0 .804 0 1.106.02.317.022.616.069.907.189a2.75 2.75 0 011.488 1.488c.12.29.167.59.188.907z"
        fill={resolvedColor}
      />
    </Svg>
  )
}

export const Dinner2Icon = cssInterop(Dinner2IconBase, {
  className: "style",
})


// ================= ShoppingcartIcon ICON =================

function ShoppingcartIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Path
        d="M16.25 22.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM8.25 22.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5zM4.84 3.94l-.2 2.45c-.04.47.33.86.8.86h15.31c.42 0 .77-.32.8-.74.13-1.77-1.22-3.21-2.99-3.21H6.27c-.1-.44-.3-.86-.61-1.21-.5-.53-1.2-.84-1.92-.84H2c-.41 0-.75.34-.75.75s.34.75.75.75h1.74c.31 0 .6.13.81.35.21.23.31.53.29.84zM20.51 8.75H5.17c-.42 0-.76.32-.8.73l-.36 4.35A2.922 2.922 0 006.92 17h11.12c1.5 0 2.82-1.23 2.93-2.73l.33-4.67a.782.782 0 00-.79-.85z"
        fill={resolvedColor}
      />
    </Svg>
  )
}

export const ShoppingcartIcon = cssInterop(ShoppingcartIconBase, {
  className: "style",
})


// ================= MATERIAL ICONS =================

type MaterialIconProps = React.ComponentProps<typeof MaterialIcons>

function MaterialIconBase(props: MaterialIconProps) {
  return <MaterialIcons {...props} />
}

export const MaterialIcon = cssInterop(MaterialIconBase, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: "color",
    },
  },
})

// ================= Wallet2 ICONS =================
function Wallet2IconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Path
        d="M22 10.97v2.06c0 .55-.44 1-1 1.02h-1.96c-1.08 0-2.07-.79-2.16-1.87-.06-.63.18-1.22.6-1.63.37-.38.88-.6 1.44-.6H21c.56.02 1 .47 1 1.02z"
        fill={resolvedColor}
      />
      <Path
        d="M20.47 15.55h-1.43c-1.9 0-3.5-1.43-3.66-3.25-.09-1.04.29-2.08 1.05-2.82.64-.66 1.53-1.03 2.49-1.03h1.55c.29 0 .53-.24.5-.53-.22-2.43-1.83-4.09-4.22-4.37-.24-.04-.49-.05-.75-.05H7c-.28 0-.55.02-.81.06C3.64 3.88 2 5.78 2 8.5v7c0 2.76 2.24 5 5 5h9c2.8 0 4.73-1.75 4.97-4.42a.49.49 0 00-.5-.53zM13 9.75H7c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h6c.41 0 .75.34.75.75s-.34.75-.75.75z"
        fill={resolvedColor}
      />
    </Svg>
  )
}
export const Wallet2Icon = cssInterop(Wallet2IconBase, {
  className: "style",
})


// ================= FOOD ICONS =================
function FoodIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
         d="M6.386 7.095A4.131 4.131 0 005.5 7C2.893 7 1 9.368 1 12c0 .899.603 1.555 1.207 1.983.63.447 1.478.81 2.435 1.096C6.568 15.657 9.169 16 12 16c2.83 0 5.432-.343 7.358-.92.957-.288 1.804-.65 2.435-1.097C22.397 13.555 23 12.9 23 12c0-.479-.176-.958-.391-1.359a5.24 5.24 0 00-.92-1.215c-.623-.62-1.498-1.192-2.531-1.37C18.384 6.836 17.128 6 15.609 6c-.552 0-1.077.116-1.559.323C13.17 5.504 12.04 5 10.76 5c-1.013 0-1.993.307-2.791.751-.614.343-1.186.804-1.582 1.344zm1.841.925c.812.69 1.393 1.673 1.638 2.76a1 1 0 01-1.95.44C7.605 9.852 6.568 9 5.5 9 4.244 9 3.007 10.207 3 11.986c.009.025.064.153.364.366.382.27 1 .556 1.852.812C6.91 13.67 9.308 14 12 14s5.09-.329 6.784-.836c.853-.256 1.47-.541 1.852-.812.29-.206.352-.333.363-.363a.625.625 0 00-.025-.108 1.68 1.68 0 00-.127-.293 3.244 3.244 0 00-.567-.743 3.513 3.513 0 00-.296-.264c.01.14.016.279.016.419a1 1 0 11-2 0c0-.53-.104-1.006-.28-1.415a.996.996 0 01-.146-.296C17.116 8.476 16.353 8 15.609 8a1.91 1.91 0 00-.301.024C15.752 8.917 16 9.94 16 11a1 1 0 11-2 0c0-2.37-1.6-4-3.241-4-.62 0-1.27.193-1.818.499a3.398 3.398 0 00-.714.52z"
        fill={resolvedColor}
      />
      <Path
        d="M2 11a1 1 0 011 .986c.008.023.063.152.364.366.382.27 1 .556 1.852.812C6.91 13.67 9.308 14 12 14s5.09-.329 6.784-.836c.853-.256 1.47-.541 1.852-.812.301-.214.356-.343.364-.367A1 1 0 0123 12c0 2.146-1.445 3.918-3.414 5.1C17.596 18.294 14.912 19 12 19s-5.596-.706-7.586-1.9C2.444 15.918 1 14.146 1 12a1 1 0 011-1z"
        fill={resolvedColor}
      />
    </Svg>
  )
}
export const FoodIcon = cssInterop(FoodIconBase, {
  className: "style",
})