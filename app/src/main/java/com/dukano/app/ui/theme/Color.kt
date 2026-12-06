package com.dukano.app.ui.theme

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color

// ---------------------------------------------------------------------------
// Brand palette
// ---------------------------------------------------------------------------

val DukanoYellow: Color = Color(0xFFF9C80E)
val DukanoLightYellow: Color = Color(0xFFFFF4B8)
val DukanoDarkYellow: Color = Color(0xFFE6B800)
val DukanoInk: Color = Color(0xFF202124)
val DukanoSecondaryText: Color = Color(0xFF777E87)
val DukanoBackground: Color = Color(0xFFF7F8FA)
val DukanoSurface: Color = Color(0xFFFFFFFF)
val DukanoTeal: Color = Color(0xFF16A6A1)
val DukanoGreen: Color = Color(0xFF168A55)
val DukanoOrange: Color = Color(0xFFF2994A)
val DukanoRed: Color = Color(0xFFD94B4B)
val DukanoBorder: Color = Color(0xFFECEDEF)

// Dark theme brand surfaces (designed, not inverted)
val DukanoDarkBackground: Color = Color(0xFF101215)
val DukanoDarkSurface: Color = Color(0xFF191C20)
val DukanoDarkSurfaceElevated: Color = Color(0xFF21252A)
val DukanoDarkText: Color = Color(0xFFF3F5F7)
val DukanoDarkSecondaryText: Color = Color(0xFFA6ADB5)
val DukanoDarkBorder: Color = Color(0xFF2A2F36)

/**
 * Extra palette tokens that Material's [androidx.compose.material3.ColorScheme]
 * does not cover: soft status containers, gradients and skeleton colours.
 */
@Immutable
data class DukanoExtraColors(
    val yellowSoft: Color,
    val tealSoft: Color,
    val greenSoft: Color,
    val orangeSoft: Color,
    val redSoft: Color,
    val violetSoft: Color,
    val violet: Color,
    val cardBorder: Color,
    val success: Color,
    val warning: Color,
    val danger: Color,
    val info: Color,
    val headerGradient: List<Color>,
    val heroGradient: List<Color>,
    val bannerGradient: List<Color>,
    val headerContent: Color,
    val headerContentMuted: Color,
    val skeletonBase: Color,
    val skeletonHighlight: Color,
    val navIndicator: Color,
)

val LightDukanoExtraColors = DukanoExtraColors(
    yellowSoft = Color(0xFFFFF6CC),
    tealSoft = Color(0xFFDDF5F3),
    greenSoft = Color(0xFFE3F5EC),
    orangeSoft = Color(0xFFFEF0E2),
    redSoft = Color(0xFFFBEAEA),
    violetSoft = Color(0xFFEFEBFB),
    violet = Color(0xFF7A5AF8),
    cardBorder = DukanoBorder,
    success = DukanoGreen,
    warning = DukanoOrange,
    danger = DukanoRed,
    info = DukanoTeal,
    headerGradient = listOf(Color(0xFFFFD83D), DukanoYellow, Color(0xFFEFBA00)),
    heroGradient = listOf(Color(0xFFFFDE59), DukanoYellow),
    bannerGradient = listOf(Color(0xFF0D8B87), DukanoTeal, Color(0xFF38BDB7)),
    headerContent = DukanoInk,
    headerContentMuted = Color(0xB3202124),
    skeletonBase = Color(0xFFEDEFF2),
    skeletonHighlight = Color(0xFFF9FAFC),
    navIndicator = DukanoLightYellow,
)

val DarkDukanoExtraColors = DukanoExtraColors(
    yellowSoft = Color(0xFF3B340F),
    tealSoft = Color(0xFF123330),
    greenSoft = Color(0xFF123026),
    orangeSoft = Color(0xFF382617),
    redSoft = Color(0xFF3A1F22),
    violetSoft = Color(0xFF26223A),
    violet = Color(0xFFB6A4FF),
    cardBorder = DukanoDarkBorder,
    success = Color(0xFF4ED08A),
    warning = Color(0xFFFFB067),
    danger = Color(0xFFFF7A7A),
    info = Color(0xFF4FD1C9),
    headerGradient = listOf(Color(0xFF1E2126), Color(0xFF16181B)),
    heroGradient = listOf(Color(0xFFF9C80E), Color(0xFFD9AC00)),
    bannerGradient = listOf(Color(0xFF0B5F5C), Color(0xFF118B86), Color(0xFF16A6A1)),
    headerContent = DukanoDarkText,
    headerContentMuted = Color(0xB3F3F5F7),
    skeletonBase = Color(0xFF23272C),
    skeletonHighlight = Color(0xFF2E3339),
    navIndicator = DukanoLightYellow,
)
