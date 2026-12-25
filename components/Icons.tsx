
import * as React from "react"
import { ComponentProps } from "react"
import { StyleSheet } from "react-native"
import { cssInterop } from "nativewind"
import Svg, { Path } from "react-native-svg"
import { MaterialIcons, MaterialCommunityIcons , Ionicons, Octicons , SimpleLineIcons, Feather , AntDesign} from "@expo/vector-icons"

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

// ================= MaterialCommunityIcons ICONS =================

type MaterialCommunityIconProps = React.ComponentProps<typeof MaterialCommunityIcons>

function MaterialCommunityIconBase(props: MaterialCommunityIconProps) {
  return <MaterialCommunityIcons {...props} />
}

export const MaterialCommunityIcon = cssInterop(MaterialCommunityIconBase, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: "color",
    },
  },
})

// ================= Ionicons ICONS =================

type IoniconProps = React.ComponentProps<typeof Ionicons>

function IoniconsBase(props: IoniconProps) {
  return <Ionicons {...props} />
}

export const Ionicon = cssInterop(IoniconsBase, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: "color",
    },
  },
})

// ================= Octicons ICONS =================

type OcticonProps = React.ComponentProps<typeof Octicons>

function OcticonsBase(props: OcticonProps) {
  return <Octicons {...props} />
}

export const Octicon = cssInterop(OcticonsBase, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: "color",
    },
  },
})

// ================= SimpleLineIcons ICONS =================

type SimpleLineIconProps = React.ComponentProps<typeof SimpleLineIcons>

function SimpleLineIconsBase(props: SimpleLineIconProps) {
  return <SimpleLineIcons {...props} />
}

export const SimpleLineIcon = cssInterop(SimpleLineIconsBase, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: "color",
    },
  },
})

// ================= Feather ICONS =================

type FeatherIconProps = React.ComponentProps<typeof Feather>

function FeatherIconBase(props: FeatherIconProps) {
  return <Feather {...props} />
}

export const FeatherIcon = cssInterop(FeatherIconBase, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: "color",
    },
  },
})


// ================= AntDesign ICONS =================

type AntDesignIconProps = React.ComponentProps<typeof AntDesign>

function AntDesignIconBase(props: AntDesignIconProps) {
  return <AntDesign {...props} />
}

export const AntDesignIcon = cssInterop(AntDesignIconBase, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: "color",
    },
  },
})



// ================= BreakFast1 ICON =================
function BreakfastIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <Path
        d="M14.667 8.667H1.333c0 .757.429 1.547 1.106 1.886l1.403.701c.104.052.192.13.256.227l1.038 1.556a.667.667 0 00.554.296h4.62a.667.667 0 00.555-.296l1.037-1.556a.667.667 0 01.257-.227l1.402-.701c.678-.339 1.106-1.129 1.106-1.886zM10 8.667a4 4 0 00-8 0"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M4.333 8.667a1.667 1.667 0 113.334 0v1.666M14 8.667c0-1.841-1.483-3.334-3.313-3.334-.616 0-1.193.17-1.687.464M6 4.37c.287-1.176 1.552-1.915 2.825-1.65 1.272.267 2.07 1.436 1.783 2.613"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const BreakfastIcon = cssInterop(BreakfastIconBase, {
  className: "style",
})


// ================= Lunch1 ICON =================
function LunchIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <Path
        d="M13.667 6.667H2.333a4 4 0 014-4h3.334a4 4 0 014 4zM7 10.667H2.667m0 0h-.334a1 1 0 110-2H8L9.333 10l1.334-1.334h3a1 1 0 110 2h-.334m-10.666 0l.414 1.657c.148.594.681 1.01 1.293 1.01h7.252c.611 0 1.145-.416 1.293-1.01l.414-1.656m0 0H12M6.667 4.333L6 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10.083 4.667H10m.167 0a.167.167 0 11-.334 0 .167.167 0 01.334 0z"
        stroke="currentColor"
        strokeLinecap="round"
      />
    </Svg>
  )
}

export const LunchIcon = cssInterop(LunchIconBase, {
  className: "style",
})


// ================= Dinner1 ICON =================
function DinnerIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)
  return (
    <Svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <Path
        d="M12.667 6.333H3.333A.667.667 0 002.667 7v5.333c0 .737.597 1.334 1.333 1.334h8c.736 0 1.333-.597 1.333-1.334V7a.667.667 0 00-.666-.667zM13.333 7.667h1.334M1.333 7.667h1.334"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M2.667 4.333h10.666M6 4.333V3c0-.368.298-.667.667-.667h2.666c.369 0 .667.299.667.667v1.333"
        stroke="currentColor"
        strokeLinecap="round"
      />
    </Svg>
  )
}

export const DinnerIcon = cssInterop(DinnerIconBase, {
  className: "style",
})


// ================= Add1Icon ICON =================

function Add1IconBase(props: IconProps) {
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
        d="M6 12h12M12 18V6"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const Add1Icon = cssInterop(Add1IconBase, {
  className: "style",
})


// ================= CopyIcon ICON =================
function CopyIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)
  return (
    <Svg
      width={18}
      height={18}
      viewBox="0 0 18 18"
      fill="none"
      {...props}
    >
      <Path
        d="M12 9.675v3.15c0 2.625-1.05 3.675-3.675 3.675h-3.15C2.55 16.5 1.5 15.45 1.5 12.825v-3.15C1.5 7.05 2.55 6 5.175 6h3.15C10.95 6 12 7.05 12 9.675z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16.5 5.175v3.15C16.5 10.95 15.45 12 12.825 12H12V9.675C12 7.05 10.95 6 8.325 6H6v-.825C6 2.55 7.05 1.5 9.675 1.5h3.15c2.625 0 3.675 1.05 3.675 3.675z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const CopyIcon = cssInterop(CopyIconBase, {
  className: "style",
})



// ================= MoreIcon ICON =================
function MoreIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <Path
        d="M8.333 15.833c0 .917.75 1.667 1.667 1.667s1.667-.75 1.667-1.667c0-.916-.75-1.666-1.667-1.666s-1.667.75-1.667 1.666zM8.333 4.167c0 .917.75 1.667 1.667 1.667s1.667-.75 1.667-1.667S10.917 2.5 10 2.5s-1.667.75-1.667 1.667zM8.333 10c0 .916.75 1.666 1.667 1.666s1.667-.75 1.667-1.666c0-.917-.75-1.667-1.667-1.667S8.333 9.083 8.333 10z"
        stroke="currentColor"
      />
    </Svg>
  )
}

export const MoreIcon = cssInterop(MoreIconBase, {
  className: "style",
})



// ================= ExportIcon ICON =================
function ExportIconBase(props: IconProps) {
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
        d="M9.32 6.5l2.56-2.56 2.56 2.56M11.88 14.18V4.01M4 12c0 4.42 3 8 8 8s8-3.58 8-8"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const ExportIcon = cssInterop(ExportIconBase, {
  className: "style",
})



// ================= ImageIcon ICON =================
function ImageIconBase(props: IconProps) {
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
        d="M3 16l4.47-4.47a1.81 1.81 0 012.56 0L14 15.5m0 0l1.5 1.5M14 15.5l1.97-1.97a1.81 1.81 0 012.56 0L21 16M15.5 8a.5.5 0 000-1m0 1a.5.5 0 010-1m0 1V7"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M3.698 19.747C2.5 18.345 2.5 16.23 2.5 12s0-6.345 1.198-7.747c.17-.2.356-.385.555-.555C5.655 2.5 7.77 2.5 12 2.5s6.345 0 7.747 1.198c.2.17.385.356.555.555C21.5 5.655 21.5 7.77 21.5 12s0 6.345-1.198 7.747c-.17.2-.356.385-.555.555C18.345 21.5 16.23 21.5 12 21.5s-6.345 0-7.747-1.198c-.2-.17-.385-.356-.555-.555z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const ImageIcon = cssInterop(ImageIconBase, {
  className: "style",
})



// ================= PdfIcon ICON =================
function PdfIconBase(props: IconProps) {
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
        d="M20 13v-2.343c0-.818 0-1.226-.152-1.594-.152-.367-.441-.657-1.02-1.235l-4.736-4.736c-.499-.499-.748-.748-1.058-.896a1.998 1.998 0 00-.197-.082C12.514 2 12.161 2 11.456 2c-3.245 0-4.868 0-5.967.886a4 4 0 00-.603.603C4 4.59 4 6.211 4 9.456V13m9-10.5V3c0 2.828 0 4.243.879 5.121C14.757 9 16.172 9 19 9h.5M19.75 16h-2.5a1 1 0 00-1 1v2m0 0v3m0-3h3m-15 3v-2.5m0 0V16H6a1.75 1.75 0 110 3.5H4.25zm6-3.5h1.5a2 2 0 012 2v2a2 2 0 01-2 2h-1.5v-6z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const PdfIcon = cssInterop(PdfIconBase, {
  className: "style",
})


// ================= CsvtIcon ICON =================
function CsvtIconBase(props: IconProps) {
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
        d="M8 14h2m4 0h2m-8 4h2m4 0h2M13 2.5V3c0 2.828 0 4.243.879 5.121C14.757 9 16.172 9 19 9h.5m.5 1.657V14c0 3.771 0 5.657-1.172 6.828C17.657 22 15.771 22 12 22c-3.771 0-5.657 0-6.828-1.172C4 19.657 4 17.771 4 14V9.456c0-3.245 0-4.868.886-5.967a4 4 0 01.603-.603C6.59 2 8.211 2 11.456 2c.705 0 1.058 0 1.381.114.067.024.133.051.197.082.31.148.559.397 1.058.896l4.736 4.736c.579.578.867.868 1.02 1.235.152.368.152.776.152 1.594z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const CsvtIcon = cssInterop(CsvtIconBase, {
  className: "style",
})



// ================= TrashIcon ICON =================

function TrashIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <Path
        d="M17.5 4.983a84.752 84.752 0 00-8.35-.416c-1.65 0-3.3.083-4.95.25l-1.7.166M7.083 4.142l.184-1.092c.133-.792.233-1.383 1.641-1.383h2.184c1.408 0 1.516.625 1.641 1.391l.184 1.084M15.708 7.617l-.541 8.391c-.092 1.309-.167 2.325-2.492 2.325h-5.35c-2.325 0-2.4-1.016-2.492-2.325l-.541-8.391M8.608 13.75h2.775M7.917 10.417h4.166"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const TrashIcon = cssInterop(TrashIconBase, {
  className: "style",
})


// ================= UserIcon ICON =================

function UserIconBase(props: IconProps) {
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
        d="M12 12a5 5 0 100-10 5 5 0 000 10zM12 14.5c-5.01 0-9.09 3.36-9.09 7.5 0 .28.22.5.5.5h17.18c.28 0 .5-.22.5-.5 0-4.14-4.08-7.5-9.09-7.5z"
        fill="currentColor"
      />
    </Svg>
  )
}

export const UserIcon = cssInterop(UserIconBase, {
  className: "style",
})


// ================= WalletMinus ICON =================

function WalletMinusBase(props: IconProps) {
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
        d="M11.94 2.21L9.53 7.82H7.12c-.4 0-.79.03-1.17.11l1-2.4.04-.09.06-.16c.03-.07.05-.13.08-.18 1.16-2.69 2.46-3.53 4.81-2.89zM18.73 8.09l-.02-.01c-.6-.17-1.21-.26-1.83-.26h-6.26l2.25-5.23.03-.07c.14.05.29.12.44.17l2.21.93c1.23.51 2.09 1.04 2.62 1.68.09.12.17.23.25.36.09.14.16.28.2.43.04.09.07.17.09.26.15.51.16 1.09.02 1.74zM18.29 9.52c-.45-.13-.92-.2-1.41-.2H7.12c-.68 0-1.32.13-1.92.39a4.894 4.894 0 00-2.96 4.49v1.95c0 .24.02.47.05.71.22 3.18 1.92 4.88 5.1 5.09.23.03.46.05.71.05h7.8c3.7 0 5.65-1.76 5.84-5.26.01-.19.02-.39.02-.59V14.2a4.9 4.9 0 00-3.47-4.68zm-3.79 7.23h-5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5c.41 0 .75.34.75.75s-.34.75-.75.75z"
        fill="currentColor"
      />
    </Svg>
  )
}

export const WalletMinus = cssInterop(WalletMinusBase, {
  className: "style",
})


// ================= ProfileIcon ICON =================

function ProfileIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <Path
        d="M10.133 9.058a1.515 1.515 0 00-.275 0A3.683 3.683 0 016.3 5.367c0-2.042 1.65-3.7 3.7-3.7a3.696 3.696 0 01.133 7.392zM5.967 12.133c-2.017 1.35-2.017 3.55 0 4.892 2.291 1.533 6.05 1.533 8.341 0 2.017-1.35 2.017-3.55 0-4.892-2.283-1.525-6.041-1.525-8.341 0z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const ProfileIcon = cssInterop(ProfileIconBase, {
  className: "style",
})


// ================= SettingIcon ICON =================

function SettingIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <Path
        d="M2.5 7.592V12.4c0 1.767 0 1.767 1.667 2.892l4.583 2.65c.692.4 1.817.4 2.5 0l4.583-2.65c1.667-1.125 1.667-1.125 1.667-2.884V7.592c0-1.759 0-1.759-1.667-2.884l-4.583-2.65c-.683-.4-1.808-.4-2.5 0l-4.583 2.65C2.5 5.833 2.5 5.833 2.5 7.592z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const SettingIcon = cssInterop(SettingIconBase, {
  className: "style",
})



// ================= LogoutIcon ICON =================

function LogoutIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <Path
        d="M12.584 13.7c-.259 3-1.8 4.225-5.175 4.225H7.3c-3.725 0-5.216-1.492-5.216-5.217V7.275c0-3.725 1.491-5.217 5.216-5.217h.109c3.35 0 4.891 1.209 5.166 4.159M7.5 10h9.483M15.125 12.792L17.916 10l-2.791-2.792"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}



export const LogoutIcon = cssInterop(LogoutIconBase, {
  className: "style",
})


// ================= InfocircleIcon ICON =================

function InfocircleIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <Path
        d="M10 18.333c4.583 0 8.333-3.75 8.333-8.333S14.583 1.667 10 1.667 1.667 5.417 1.667 10s3.75 8.333 8.333 8.333zM10 6.667v4.166"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.996 13.333h.007"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export const InfocircleIcon = cssInterop(InfocircleIconBase, {
  className: "style",
})


// ================= SunIcon ICON =================

function SunIconBase(props: IconProps) {
  const resolvedColor = getIconColor(props)

  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <Path
        d="M10 15.417a5.417 5.417 0 100-10.834 5.417 5.417 0 000 10.834z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M15.95 15.95l-.108-.108m0-11.684l.108-.108-.108.108zM4.05 15.95l.108-.108-.108.108zM10 1.733v-.066.066zm0 16.6v-.066.066zM1.733 10h-.067.067zm16.6 0h-.066.066zM4.158 4.158L4.05 4.05l.108.108z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}



export const SunIcon = cssInterop(SunIconBase, {
  className: "style",
})
