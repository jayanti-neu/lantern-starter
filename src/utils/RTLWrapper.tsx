import React from "react";

interface RTLWrapperProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

/**
 * Wraps Hebrew text with the correct lang and dir attributes.
 * Always use this component for any Hebrew text in the app.
 *
 * @example
 * <RTLWrapper>אַשְׁרֵי</RTLWrapper>
 * <RTLWrapper as="span" className="my-class">יְהוָה</RTLWrapper>
 */
export default function RTLWrapper({
  children,
  className,
  as: Tag = "span",
}: RTLWrapperProps) {
  return (
    <Tag lang="he" dir="rtl" className={className}>
      {children}
    </Tag>
  );
}
