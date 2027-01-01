import { SvgIconProps } from '@mui/material/SvgIcon';

interface IconProps extends SvgIconProps {
  icon: React.ComponentType<SvgIconProps>;
}

export function Icon({ icon: IconComponent, sx, ...props }: IconProps) {
  return (
    <IconComponent
      sx={{
        fill: 'currentColor !important',
        color: 'inherit !important',
        ...sx,
      }}
      {...props}
    />
  );
}
