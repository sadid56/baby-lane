"use client";

import { Box } from "@/components/ui/box";
import { Typography } from "@/components/ui/typography";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { IMAGES } from "@/constant/images";

interface RecentUsersProps {
  users: {
    id: string;
    name: string | null;
    email: string | null;
    image: string | null;
    createdAt: string;
  }[];
}

export function RecentUsers({ users }: RecentUsersProps) {
  return (
    <Card
      sx={{
        gridColumn: { md: "span 3" },
      }}
    >
      <CardHeader
        title={
          <Typography component='h3' preset='adminCardTitle'>
            Recent Users
          </Typography>
        }
        subheader={
          <Typography preset='adminCardSubtitle' sx={{ mt: 0.5 }}>
            Latest users who joined the platform.
          </Typography>
        }
        sx={{ pb: 1 }}
      />

      <CardContent>
        {users.length === 0 ? (
          <Box sx={{ py: 4, textAlign: "center", color: "text.secondary" }}>
            <Typography sx={{ fontSize: 14 }}>No recent users found.</Typography>
          </Box>
        ) : (
          <Box variant="stack" sx={{ gap: 3 }}>
            {users.map((user) => (
              <Box variant="row" key={user.id}>
              <Avatar
                src={user.image || IMAGES.default_avatar}
                alt={user.name || "Avatar"}
                sx={{
                  width: 36,
                  height: 36,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {user.name?.[0]?.toUpperCase() || "U"}
              </Avatar>

              <Box variant="stack"
                sx={{ ml: 2,
                  gap: 0.5,
                  minWidth: 0 }}
              >
                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 500,
                    lineHeight: 1.2,
                    color: "text.primary",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {user.name || "Anonymous"}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "text.secondary",
                    lineHeight: 1.3,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {user.email}
                </Typography>
              </Box>

              <Box
                component='span'
                sx={{
                  ml: "auto",
                  flexShrink: 0,
                  fontSize: 12,
                  color: "text.secondary",
                  whiteSpace: "nowrap",
                }}
              >
                {new Date(user.createdAt).toLocaleDateString()}
              </Box>
            </Box>
          ))}
        </Box>
        )}
      </CardContent>
    </Card>
  );
}
