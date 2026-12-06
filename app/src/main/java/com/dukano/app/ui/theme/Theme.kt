package com.dukano.app.ui.theme

import android.app.Activity
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

private val LightColorScheme = lightColorScheme(
    primary = DukanoYellow,
    onPrimary = DukanoInk,
    primaryContainer = DukanoLightYellow,
    onPrimaryContainer = DukanoInk,
    inversePrimary = DukanoDarkYellow,
    secondary = DukanoTeal,
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFDDF5F3),
    onSecondaryContainer = Color(0xFF06403E),
    tertiary = DukanoOrange,
    onTertiary = Color.White,
    tertiaryContainer = Color(0xFFFEF0E2),
    onTertiaryContainer = Color(0xFF5C3210),
    background = DukanoBackground,
    onBackground = DukanoInk,
    surface = DukanoSurface,
    onSurface = DukanoInk,
    surfaceVariant = Color(0xFFF1F3F5),
    onSurfaceVariant = DukanoSecondaryText,
    surfaceTint = DukanoYellow,
    inverseSurface = DukanoInk,
    inverseOnSurface = Color(0xFFF5F6F8),
    error = DukanoRed,
    onError = Color.White,
    errorContainer = Color(0xFFFBEAEA),
    onErrorContainer = Color(0xFF5C1B1B),
    outline = DukanoBorder,
    outlineVariant = Color(0xFFF1F2F4),
    scrim = Color.Black,
)

private val DarkColorScheme = darkColorScheme(
    primary = DukanoYellow,
    onPrimary = Color(0xFF231D00),
    primaryContainer = Color(0xFF3B340F),
    onPrimaryContainer = Color(0xFFFFE680),
    inversePrimary = DukanoDarkYellow,
    secondary = Color(0xFF4FD1C9),
    onSecondary = Color(0xFF00302E),
    secondaryContainer = Color(0xFF123330),
    onSecondaryContainer = Color(0xFFB5F1EC),
    tertiary = Color(0xFFFFB067),
    onTertiary = Color(0xFF3A1E00),
    tertiaryContainer = Color(0xFF382617),
    onTertiaryContainer = Color(0xFFFFDCC0),
    background = DukanoDarkBackground,
    onBackground = DukanoDarkText,
    surface = DukanoDarkSurface,
    onSurface = DukanoDarkText,
    surfaceVariant = DukanoDarkSurfaceElevated,
    onSurfaceVariant = DukanoDarkSecondaryText,
    surfaceTint = DukanoYellow,
    inverseSurface = DukanoDarkText,
    inverseOnSurface = DukanoDarkBackground,
    error = Color(0xFFFF7A7A),
    onError = Color(0xFF3A0B0B),
    errorContainer = Color(0xFF3A1F22),
    onErrorContainer = Color(0xFFFFD6D6),
    outline = DukanoDarkBorder,
    outlineVariant = Color(0xFF23272C),
    scrim = Color.Black,
)

val LocalDukanoColors = staticCompositionLocalOf { LightDukanoExtraColors }

@Suppress("UNUSED_PARAMETER")
object DukanoTheme {
    val colors: DukanoExtraColors
        @Composable
        @ReadOnlyComposable
        get() = LocalDukanoColors.current

    val typography
        @Composable
        @ReadOnlyComposable
        get() = MaterialTheme.typography

    val shapes
        @Composable
        @ReadOnlyComposable
        get() = MaterialTheme.shapes
}

@Composable
fun DukanoTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    val colorScheme = if (darkTheme) DarkColorScheme else LightColorScheme
    val extraColors = if (darkTheme) DarkDukanoExtraColors else LightDukanoExtraColors

    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as? Activity)?.window ?: return@SideEffect
            window.statusBarColor = Color.Transparent.toArgb()
            window.navigationBarColor = Color.Transparent.toArgb()
            WindowCompat.getInsetsController(window, view).apply {
                isAppearanceLightStatusBars = !darkTheme
                isAppearanceLightNavigationBars = !darkTheme
            }
        }
    }

    CompositionLocalProvider(LocalDukanoColors provides extraColors) {
        MaterialTheme(
            colorScheme = colorScheme,
            typography = DukanoTypography,
            shapes = DukanoShapes,
            content = content,
        )
    }
}
