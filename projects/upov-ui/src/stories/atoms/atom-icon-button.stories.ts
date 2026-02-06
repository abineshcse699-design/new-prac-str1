import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { AtomIconButtonComponent } from '../../lib/atoms/atom-icon-button.component/atom-icon-button.component';

const meta: Meta<AtomIconButtonComponent> = {
  title: 'Atoms/Icon Button',
  component: AtomIconButtonComponent,
  decorators: [
    moduleMetadata({
      imports: [AtomIconButtonComponent],
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Icon-only button used for actions and menus.
        `,
      },
    },
  },
  argTypes: {
    icon: {
      control: 'text',
      description: 'Material icon name',
    },
  },
};

export default meta;
type Story = StoryObj<AtomIconButtonComponent>;

export const Default: Story = {
  args: {
    icon: 'more_horiz',
  },
};

export const DifferentIcons: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap:12px">
        <app-atom-icon-button icon="edit"></app-atom-icon-button>
        <app-atom-icon-button icon="delete"></app-atom-icon-button>
        <app-atom-icon-button icon="visibility"></app-atom-icon-button>
      </div>
    `,
  }),
};

export const InTable: Story = {
  render: () => ({
    template: `
      <table>
        <tr>
          <td style="padding:12px">
            <app-atom-icon-button icon="more_horiz"></app-atom-icon-button>
          </td>
        </tr>
      </table>
    `,
  }),
};
