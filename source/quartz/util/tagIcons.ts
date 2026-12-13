import {
  LineDotRightHorizontal,
  LifeBuoy,
  LandPlot,
  Earth,
  MapPin,
  Swords,
  ShieldQuestionMark,
  UserGroup,
  ShipCargo,
  RouteArrowRight,
  MapPinSearch,
} from "lucide-preact"

export const tagIcons: Record<string, any> = {
  spoke: LineDotRightHorizontal,
  hub: LifeBuoy,
  region: LandPlot,
  planet: Earth,
  location: MapPin,
  enemy: Swords,
  neutral: ShieldQuestionMark,
  faction: UserGroup,
  cargoship: ShipCargo,
  patrol: RouteArrowRight,
  scout: MapPinSearch,

  threat: ShieldQuestionMark,
  armament: ShieldQuestionMark,
  shield: ShieldQuestionMark,
  engagement_range: ShieldQuestionMark,
  sos_range: ShieldQuestionMark,
  size: ShieldQuestionMark,

}