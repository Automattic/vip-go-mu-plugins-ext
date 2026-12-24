=== Real-Time Collaboration ===
Contributors: alecgeatches, czarate, smithjw1, joefusco, jaredrethman, nickchomey, iamchitti, gziolo, giteshsarvaiya, shekharnwagh
Tags: collaboration, real-time, block editor, gutenberg
Requires at least: 7.1
Tested up to: 7.2
Stable tag: 0.3.0
Requires PHP: 7.4
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Server-aware real-time collaboration for the block editor.

== Description ==

Several people can edit one post at the same time. WordPress merges their changes on the server with the intent-log sync engine, so an edit someone made is never silently lost, and a change that conflicts with another is set aside for review.

Updates travel by polling, which works on every host, or over a WebSocket served by a bundled PHP daemon. The Settings → Collaboration screen explains every option.

The plugin needs the [Presence API](https://wordpress.org/plugins/presence-api/), which WordPress offers to install from the plugins screen.

== Installation ==

1. Install and activate the plugin. WordPress offers to install the Presence API first.
2. Open the same post in two browsers as two different users and type.

== Changelog ==

See [CHANGELOG.md](https://github.com/WordPress/real-time-collaboration/blob/trunk/CHANGELOG.md).
