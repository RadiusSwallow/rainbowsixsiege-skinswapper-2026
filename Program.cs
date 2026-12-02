using System;
using System.Collections.Generic;
using System.Linq;

namespace rainbowsixsiegeskinswapper2026;

public static class BuildInfo
{
    public const string Version = "7mfb-186d21";
    private static readonly string[] TOPICS = { "core", "utils", "misc" };

public static IReadOnlyList<string> Head()
        => TOPICS.Take(2).ToArray();
}
